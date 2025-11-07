const mysqlcon = require("../Database/connection");

module.exports.orderSummary = async (req, res) => {
  try {
    let sqlShow = `SELECT * FROM tbl_order_list`;
    let resultShow = await mysqlcon(sqlShow)
    if (!resultShow) {
      return res.status(200).json({
        message: 'No order history found'
      });
    } else {
      return res.status(201).json({
        message: 'Order Summary'
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: 'An error occurred'
    });
  }
}

// module.exports.order = async (req, res) => {
//   const userId = req.user;
//   if (!userId) {
//     return res.status(400).json({
//       message: 'User ID is required'
//     });
//   }

//   try {
//     // Adjust the SQL query to filter by userId
//     let sqlShow = `SELECT * FROM tbl_order_list WHERE user_id = ?`;
//     let resultShow = await mysqlcon(sqlShow, [userId]);

//     if (resultShow.length === 0) {
//       return res.status(200).json({
//         message: 'No order history found for this user'
//       });
//     } else {
//       return res.status(200).json({
//         message: 'Order Summary',
//         orderHistory: resultShow // Include the order data in the response
//       });
//     }
//   } catch (error) {
//     console.log(error);
//     return res.status(500).json({
//       message: 'An error occurred'
//     });
//   }
// }

module.exports.getPurchaseDetails = async (req, res) => {
  try {
    const user_id = req.user;
    const {order_id} = req.body;
    

    if (!user_id) {
      return res.status(400).json({ message: "User ID is required" });
    }

    if (!order_id) {
      return res.status(400).json({ message: "Order ID is required" });
    }

    // Fetch all purchase items for the given order_id
    const sqlFetchPurchases = "SELECT product_id, quantity, transaction_status, purchase_date FROM tbl_purchase_item WHERE order_id = ?";
    const purchaseResult = await mysqlcon(sqlFetchPurchases, [order_id]);
   

    if (!Array.isArray(purchaseResult) || purchaseResult.length === 0) {
      return res.status(404).json({ message: "No purchase records found for this order" });
    }

    // Get unique product IDs and keep quantity mapping
    const productQuantityMap = purchaseResult.reduce((acc, purchase) => {
      acc[purchase.product_id] = purchase.quantity;
      return acc;
    }, {});

    const productIds = Object.keys(productQuantityMap);

    // Fetch only required product details
    const sqlFetchProducts = `
      SELECT product_id, product_name,image, price FROM tbl_products WHERE product_id IN (?)
    `;
    const productResult = await mysqlcon(sqlFetchProducts, [productIds]);

    if (!Array.isArray(productResult)) {
      return res.status(500).json({ message: "Unexpected data format for product records" });
    }

    // Include quantity in the response
    const productsWithQuantity = productResult.map((product) => ({
      product_name: product.product_name,
      price: product.price,
      image:product.image,
      quantity: productQuantityMap[product.product_id] || 0,
    }));

    // Fetch billing details for the given order_id
    const sqlFetchBilling = `
      SELECT * FROM tbl_billing_details WHERE order_id = ?
    `;
    const billingResult = await mysqlcon(sqlFetchBilling, [order_id]);

    if (!Array.isArray(billingResult) || billingResult.length === 0) {
      return res.status(404).json({ message: "Billing details not found for this order" });
    }

    // Structure the billing details
    const billingDetails = billingResult[0];

    // Group purchases by order_id with billing details
    const groupedOrder = {
      order_id,
      transaction_status: purchaseResult[0].transaction_status,
      purchase_date: purchaseResult[0].purchase_date,
      products: productsWithQuantity,
      billing_details: billingDetails, // Add billing details
    };

    return res.status(200).json({
      message: "Most Recent Purchase Details",
      purchase_History: groupedOrder,
    });

  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({
      message: "An error occurred",
      error: error.message,
    });
  }
};


// module.exports.order = async (req, res) => {
//   const userId = req.user;
//   if (!userId) {
//     return res.status(400).json({
//       message: 'User ID is required'
//     });
//   }
//   try {
//     // Join purchase item with product details
//     let sqlShow = `
//       SELECT
//         pi.*,
//         p.product_name ,
//         p.image ,
//         p.rate ,
//         p.description
//       FROM tbl_purchase_item pi
//       INNER JOIN tbl_products p ON pi.product_id = p.product_id
//       WHERE pi.user_id = ?
//     `;
//     let resultShow = await mysqlcon(sqlShow, [userId]);
//     if (resultShow.length === 0) {
//       return res.status(200).json({
//         message: 'No order history found for this user'
//       });
//     } else {
//       return res.status(200).json({
//         message: 'Order Summary',
//         orderHistory: resultShow
//       });
//     }
//   } catch (error) {
//     console.log(error);
//     return res.status(500).json({
//       message: 'An error occurred'
//     });
//   }
// };
