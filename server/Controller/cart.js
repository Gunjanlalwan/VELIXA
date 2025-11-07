const mysqlcon = require("../Database/connection");
const dateTime = require('node-datetime')
const emailvalidator = require('email-validator')
const moment = require('moment');

module.exports.addToCart = async (req, res) => {
    try {
        const user_id = req.user;
        const { cartData } = req.body;
        if (!user_id || !cartData || !Array.isArray(cartData) || cartData.length === 0) {
            return res.status(400).json({
                status: false,
                message: "Invalid or empty cart data.",
            });
        }
        let pendingQueries = cartData.length;
        let hasErrorOccurred = false;
        let isResponseSent = false;
        for (const item of cartData) {
            let { product_id, product_name, image, final_rate, quantity, size } = item;
            if (!product_id || !quantity ) {
                return res.status(400).json({
                    status: false,
                    message: "Product ID, quantity, and size are required for all items.",
                });
            }
            size = size.trim();
            const checkSql = `
                SELECT quantity FROM tbl_cart_detail
                WHERE user_id = ? AND product_id = ? AND size = ?
            `;
            mysqlcon(checkSql, [user_id, product_id, size], (err, results) => {
                if (err && !hasErrorOccurred) {
                    console.log("Database SELECT error:", err);
                    hasErrorOccurred = true;
                    if (!isResponseSent) {
                        isResponseSent = true;
                        return res.status(500).json({ status: false, message: "Database error." });
                    }
                    return;
                }
                if (results.length > 0) {
                    const existingQuantity = results[0].quantity;
                    const newTotal = existingQuantity + quantity;
                    if (newTotal > 5) {
                        if (!isResponseSent) {
                            isResponseSent = true;
                            return res.status(400).json({
                                status: false,
                                message: `You can only add a maximum of 5 items of product ${product_name} (size: ${size}). You already have ${existingQuantity} in your cart.`,
                            });
                        }
                        return;
                    }
                    const updateSql = `
                        UPDATE tbl_cart_detail
                        SET quantity = ?, price = ?, image = ?, product_name = ?
                        WHERE user_id = ? AND product_id = ? AND size = ?
                    `;
                    mysqlcon(updateSql, [newTotal, final_rate, image, product_name, user_id, product_id, size], (err) => {
                        pendingQueries--;
                        if (err && !hasErrorOccurred) {
                            hasErrorOccurred = true;
                            if (!isResponseSent) {
                                isResponseSent = true;
                                return res.status(500).json({ status: false, message: "Error updating cart." });
                            }
                        }
                        if (pendingQueries === 0 && !hasErrorOccurred && !isResponseSent) {
                            res.status(200).json({ status: true, message: "Cart updated successfully" });
                        }
                    });
                } else {
                    // Product not in cart
                    if (quantity > 5) {
                        if (!isResponseSent) {
                            isResponseSent = true;
                            return res.status(400).json({
                                status: false,
                                message: `You can only add a maximum of 5 items of product ${product_name} (size: ${size}).`,
                            });
                        }
                        return;
                    }
                    const insertSql = `
                        INSERT INTO tbl_cart_detail
                        (user_id, product_id, product_name, image, price, quantity, size, createdDate)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                    `;
                    mysqlcon(insertSql, [user_id, product_id, product_name, image, final_rate, quantity, size, new Date()], (err) => {
                        pendingQueries--;
                        if (err && !hasErrorOccurred) {
                            hasErrorOccurred = true;
                            if (!isResponseSent) {
                                isResponseSent = true;
                                return res.status(500).json({ status: false, message: "Error adding to cart." });
                            }
                        }
                        if (pendingQueries === 0 && !hasErrorOccurred && !isResponseSent) {
                            res.status(200).json({ status: true, message: "Cart updated successfully" });
                        }
                    });
                }
            });
        }
    } catch (error) {
        res.status(500).json({
            status: false,
            message: "An error occurred while updating cart items.",
            error: error.message,
        });
    }
};







module.exports.getCartDetails = async (req, res) => {
  try {
    const user_id = req.user;

    if (!user_id) {
      return res.status(401).json({
        status: false,
        message: "User not authenticated",
        cartDetails: []
      });
    }

    const selectSql = `
      SELECT 
        cart_id,
        user_id,
        product_id,
        product_name,
        image,
        price,
        quantity,
        size,
        createdDate
      FROM tbl_cart_detail 
      WHERE user_id = ?
    `;

    const results = await mysqlcon(selectSql, [user_id]); // ✅ use array to prevent SQL injection

    res.status(200).json({
      status: true,
      message: "Cart details retrieved successfully",
      cartDetails: results
    });
  } catch (e) {
    res.status(500).json({
      status: false,
      message: "Something went wrong while fetching cart",
      cartDetails: []
    });
  }
};

// module.exports.updateCartQuantity = async (req, res) => {
//     try {
//         const user_id = req.user;
//         const { product_id, change, size } = req.body;
//         console.log(req.body)
//         if (!product_id || typeof change !== "number" || !size) {
//             return res.status(400).json({
//                 status: false,
//                 message: "Invalid product ID, size, or change value",
//             });
//         }
//         const checkSql = `
//             SELECT quantity FROM tbl_cart_detail
//             WHERE user_id = ? AND product_id = ? AND size = ?
//         `;
//         const existingCart = await mysqlcon(checkSql, [user_id, product_id, size]);
//         if (existingCart.length === 0) {
//             return res.status(404).json({
//                 status: false,
//                 message: "Product not found in cart with the specified size",
//             });
//         }
//         let previousQuantity = existingCart[0].quantity;
//         let updatedQuantity = previousQuantity + change;
//         // Prevent going below 1
//         if (updatedQuantity < 1) {
//             updatedQuantity = 1;
//         }
//         // Prevent going above 5
//         if (updatedQuantity > 5) {
//             return res.status(400).json({
//                 status: false,
//                 message: "You can only add up to 5 items of this product (per size).",
//                 previousQuantity,
//                 attemptedQuantity: updatedQuantity,
//             });
//         }
//         // Update only if changed
//         if (previousQuantity !== updatedQuantity) {
//             const updateSql = `
//                 UPDATE tbl_cart_detail
//                 SET quantity = ?
//                 WHERE user_id = ? AND product_id = ? AND size = ?
//             `;
//             const result = await mysqlcon(updateSql, [updatedQuantity, user_id, product_id, size]);
//             if (result.affectedRows > 0) {
//                 return res.status(200).json({
//                     status: true,
//                     message: `Quantity updated from ${previousQuantity} to ${updatedQuantity}`,
//                     previousQuantity,
//                     updatedQuantity,
//                 });
//             }
//         }
//         return res.status(200).json({
//             status: true,
//             message: "No changes made to quantity",
//             previousQuantity,
//             updatedQuantity,
//         });
//     } catch (error) {
//         console.log(error);
        
//         return res.status(500).json({
//             status: false,
//             message: error.message,
//             error: error.message,
//         });
//     }
// };

module.exports.updateCartQuantity = async (req, res) => {
    try {
        const user_id = req.user;
        const { product_id,  size } = req.body;
        console.log(req.body);
     const change = Number(req.body.change); 
        if (!product_id) {
              console.log(product_id,
                "product_id"
              );
            return res.status(400).json({
                status: false,
                message: "Invalid product ID or change value",
            });
        }

        let checkSql, checkParams;
        if (size) {
            checkSql = `
                SELECT quantity FROM tbl_cart_detail
                WHERE user_id = ? AND product_id = ? AND size = ?
            `;
            checkParams = [user_id, product_id, size];
        } else {
            checkSql = `
                SELECT quantity FROM tbl_cart_detail
                WHERE user_id = ? AND product_id = ? AND (size IS NULL OR size = '')
            `;
            checkParams = [user_id, product_id];
        }

        const existingCart = await mysqlcon(checkSql, checkParams);

        if (existingCart.length === 0) {
            return res.status(404).json({
                status: false,
                message: "Product not found in cart",
            });
        }

        let previousQuantity = existingCart[0].quantity;
        console.log(previousQuantity,"previousQuantity");
        
        let updatedQuantity = previousQuantity + change;
console.log(updatedQuantity,"updatedQuantity");

        if (updatedQuantity < 1) {
            updatedQuantity = 1;
        }

        if (updatedQuantity > 5) {
            return res.status(400).json({
                status: false,
                message: "You can only add up to 5 items of this product (per size).",
                previousQuantity,
                attemptedQuantity: updatedQuantity,
            });
        }

        if (previousQuantity !== updatedQuantity) {
            let updateSql, updateParams;
            if (size) {
                updateSql = `
                    UPDATE tbl_cart_detail
                    SET quantity = ?
                    WHERE user_id = ? AND product_id = ? AND size = ?
                `;
                updateParams = [updatedQuantity, user_id, product_id, size];
            } else {
                updateSql = `
                    UPDATE tbl_cart_detail
                    SET quantity = ?
                    WHERE user_id = ? AND product_id = ? AND (size IS NULL OR size = '')
                `;
                updateParams = [updatedQuantity, user_id, product_id];
            }

            const result = await mysqlcon(updateSql, updateParams);

            if (result.affectedRows > 0) {
                return res.status(200).json({
                    status: true,
                    message: `Quantity updated from ${previousQuantity} to ${updatedQuantity}`,
                    previousQuantity,
                    updatedQuantity,
                });
            }
        }

        return res.status(200).json({
            status: true,
            message: "No changes made to quantity",
            previousQuantity,
            updatedQuantity,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            status: false,
            message: "Server Error",
            error: error.message,
        });
    }
};


module.exports.delete_product_from_cart = async function (req, res) {
    try {
        const user_id = req.user;;
        let { product_id ,cart_id} = req.body;
        if (!product_id) {
            return res.status(400).json({
                message: 'product id is required'
            })
        }
        const sql = 'DELETE FROM tbl_cart_detail WHERE user_id = ? AND product_id = ? AND cart_id=?';
        const result = await mysqlcon(sql, [user_id, product_id,cart_id]);
        if (result.affectedRows > 0) {
            return res.status(200).json({
                message: `PRODUCT DELETED FROM CART SUCCESSFULLY`
            })
        }
        else {
            return res.status(400).json({
                "message": "data not found"
            })
        };
    } catch (error) {
        // console.log(error);
        return res.status(500).json({
            message: error.message,
            error: error.message,
        })
    }
}

module.exports.placeOrder = async function (req, res) {
    const userId = req.user;
    const { order_id, billingDetails } = req.body;

    if (!userId) {
        return res.status(400).json({ message: 'User ID is required' });
    }

    if (!order_id) {
        return res.status(400).json({ message: 'Order ID is required' });
    }

    if (!billingDetails || !billingDetails.email) {
        return res.status(400).json({ message: 'Billing details and email are required' });
    }

    try {
        // Validate email format
        let email = billingDetails.email.trim().toLowerCase();
        if (!emailvalidator.validate(email)) {
            return res.status(400).json({ message: 'Invalid email format' });
        }

        // Fetch cart items
        let sqlFetchCartItems = `SELECT * FROM tbl_cart_detail WHERE user_id = ?`;
        let cartItems = await mysqlcon(sqlFetchCartItems, [userId]);

        if (cartItems.length === 0) {
            return res.status(404).json({ message: 'No cart items found for this user' });
        }

        // Insert cart items into purchase table
        let sqlInsert = `INSERT INTO tbl_purchase_item 
        (user_id, cart_id, quantity, product_id, order_id, purchase_date) 
        VALUES ?`;

        let purchaseValues = cartItems.map(item => [
            userId,
            item.cart_id,
            item.quantity,
            item.product_id,
            order_id,
            new Date()
        ]);

        await mysqlcon(sqlInsert, [purchaseValues]);

        // Insert billing details into database
        var billingData = {
            order_id: order_id,
            FirstName: billingDetails.firstName,
            lastName: billingDetails.lastName,
            user_id: userId,
            email: email,
            phoneNumber: billingDetails.phone,
            Address: billingDetails.streetAddress,
            country: billingDetails.country,
            city: billingDetails.city,
            postcode: billingDetails.postcode,
            createdDate: moment().format('YYYY-MM-DD HH:mm:ss'),
            updatedDate: moment().format('YYYY-MM-DD HH:mm:ss'),
        };

        const sqlBilling = "INSERT INTO tbl_billing_details SET ?";
        var billingResponse = await mysqlcon(sqlBilling, [billingData]);

        if (!billingResponse) {
            return res.status(400).json({
                message: 'Failed to save billing details'
            });
        }

        // Delete cart items after purchase
        let sqlDelete = `DELETE FROM tbl_cart_detail WHERE user_id = ?`;
        let resultDelete = await mysqlcon(sqlDelete, [userId]);

        if (resultDelete.affectedRows === 0) {
            return res.status(500).json({ message: 'Failed to delete cart items' });
        }

        return res.status(200).json({
            message: 'Order placed successfully, cart items moved to purchase table, and billing details saved'
        });

    } catch (error) {
        console.error('Error:', error);
        return res.status(500).json({ message: error.message });
    }
};

module.exports.paymentStatus = async (req, res) => {
    try {
        const { orderId } = req.body;

        if (!orderId) {
            return res.status(400).json({ message: "Order ID is required" });
        }

        const getStatusQuery = `
            SELECT 
                t.*, 
                p.*
            FROM tbl_transactions t
            LEFT JOIN tbl_purchase_item p ON t.order_id = p.order_id
            WHERE t.order_id = ?;
        `;

        const [rows] = await mysqlcon(getStatusQuery, [orderId]);

        if (rows.length === 0) {
            return res.status(404).json({ message: "Order not found" });
        }

        res.json({ data: rows });

    } catch (error) {
        console.error("Error fetching order status:", error);
        res.status(500).json({ message: "Error fetching order status" });
    }
};