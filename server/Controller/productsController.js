const mysqlcon = require("../Database/connection");
const dateTime = require("node-datetime");
const emailvalidator = require("email-validator");
const config = require("../Database/config");
const sendMail = require("../sendMail");
const slugify = require("slugify");
var dt = dateTime.create();
var formatted_date = dt.format("Y-m-d H:M:S");

module.exports.getallproducts = async (req, res) => {
  try {
    const dataSql = `
      SELECT p.*, 
             c.category_name, 
             sc.subcategory_name 
      FROM tbl_products p
      LEFT JOIN tbl_categories c ON p.category_id = c.category_id
      LEFT JOIN tbl_sub_categories sc ON p.subcategory_id = sc.id  
      ORDER BY p.created_date DESC`;

    const result = await mysqlcon(dataSql);

    return res.status(200).send({
      message:
        result.length > 0 ? `Fetched ${result.length} records` : "NO DATA",
      status: "success",
      data: result,
    });
  } catch (e) {
    console.error("Error: ", e);
    res.status(500).json({
      status: false,
      message: "Error fetching products.",
      data: [],
    });
  }
};

// module.exports.findbyid = async (req, res) => {
//   try {
//     let { product_name } = req.query;

//     if (!product_name) {
//       return res.status(400).json({
//         message: "Product name is required",
//       });
//     }

//     // Normalize to an array
//     if (!Array.isArray(product_name)) {
//       product_name = [product_name];
//     }

//     // Generate placeholders for query
//     const placeholders = product_name.map(() => "?").join(",");

//     // SQL Query with JOINs to fetch category_name and subcategory_name
//     const sql = `
//       SELECT
//         p.*,
//         c.category_name,
//         s.subcategory_name
//       FROM tbl_products p
//       LEFT JOIN tbl_categories c ON p.category_id = c.category_id
//       LEFT JOIN tbl_sub_categories s ON p.category_id = s.category_id
//       WHERE p.product_name IN (${placeholders})
//     `;

//     const result = await mysqlcon(sql, product_name);

//     if (result.length > 0) {
//       return res.status(200).json({
//         message: "Products fetched successfully",
//         data: result,
//       });
//     } else {
//       return res.status(404).json({
//         message: "No products found",
//       });
//     }
//   } catch (err) {
//     console.error("Error: ", err);
//     return res.status(500).json({
//       message: "Internal server error",
//     });
//   }
// };

module.exports.findbyid = async (req, res) => {
  try {
    const {product_name} = req.query;

    if (!product_name) {
      return res.status(400).json({
        message: "Product name is required",
      });
    }

    const sql = `
      SELECT * 
      FROM tbl_products 
      WHERE product_name = ?
      LIMIT 1
    `;

    const result = await mysqlcon(sql, [product_name]);

    if (result.length > 0) {
      return res.status(200).json({
        message: "Product fetched successfully",
        data: result[0],
      });
    } else {
      return res.status(404).json({
        message: "Product not found",
      });
    }
  } catch (err) {
    console.error("Error: ", err);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports.categories = async (req, res) => {
  try {
    // Fetch all main categories
    const categories = await mysqlcon("SELECT * FROM tbl_categories");

    // For each category, fetch its subcategories
    const categoryWithSubcategories = await Promise.all(
      categories.map(async (category) => {
        const subcategories = await mysqlcon(
          "SELECT * FROM tbl_sub_categories WHERE category_id = ?",
          [category.category_id] // match with category_id from categories
        );

        return {
          ...category,
          subcategories,
        };
      })
    );

    res.json({ status: true, data: categoryWithSubcategories });
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).json({ status: false, message: "Server error" });
  }
};

module.exports.findByCategory = async (req, res) => {
  try {
    let { category_name } = req.query;

    if (!category_name) {
      return res.status(400).json({
        message: "Category name is required",
      });
    }

    // Step 1: Find category_id from category_name
    const [category] = await mysqlcon(
      "SELECT category_id FROM tbl_categories WHERE category_name = ?",
      [category_name]
    );

    if (!category) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    // Step 2: Find products by category_id
    const products = await mysqlcon(
      "SELECT * FROM tbl_products WHERE category_id = ?",
      [category.category_id]
    );

    if (products.length > 0) {
      return res.status(200).json({
        message: "Products fetched successfully",
        data: products,
      });
    } else {
      return res.status(404).json({
        message: "No products found for this category",
      });
    }
  } catch (err) {
    console.error("Error: ", err);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports.add_products = async function (req, res) {
  const data = req.body;
  const image = req.file;

  console.log("Received data:", { data, image }); // Log the received data and image

  try {
    // Required fields list
    const requiredFields = [
      "product_name",
      "price",
      "discount",
      "description",
      "rate",
      "category_id",
      "subcategory_id",
    ];

    // Check for missing fields
    const missingFields = requiredFields.filter(
      (field) => !data[field] || data[field].toString().trim() === ""
    );

    if (missingFields.length > 0) {
      return res.status(400).json({
        status: false,
        message: `Missing required fields: ${missingFields.join(", ")}`, // Ensure missingFields is an array of strings
      });
    }

    // Validate field types
    if (
      typeof data.product_name !== "string" ||
      isNaN(parseFloat(data.price)) ||
      parseFloat(data.price) <= 0 ||
      isNaN(parseFloat(data.discount)) ||
      parseFloat(data.discount) <= 0 ||
      typeof data.description !== "string" ||
      isNaN(parseInt(data.quantity)) ||
      parseInt(data.quantity) < 0 ||
      (data.rate &&
        (isNaN(parseFloat(data.rate)) || parseFloat(data.rate) <= 0))
    ) {
      return res.status(400).json({
        status: false,
        message:
          "Invalid field values. Ensure product_name is a string, price and discount are numbers greater than 0, and quantity is a valid number.",
      });
    }

    const category_id = data.category_id ? parseInt(data.category_id) : 0;
    const sub_category_id = data.subcategory_id
      ? parseInt(data.subcategory_id)
      : 0;
    const sub_sub_category_id = data.sub_sub_category_id
      ? parseInt(data.sub_sub_category_id)
      : 0;

    // Ensure formatted_date is defined
    const formatted_date = new Date()
      .toISOString()
      .slice(0, 19)
      .replace("T", " ");

    // Initialize image field
    let product_image = null;

    // Assign image filename if the image is uploaded
    if (image) {
      product_image = image.filename; // Save the file name in the database
    } else {
      // Handle case where image is not uploaded (optional)
      console.log("No image uploaded");
    }

    // Create the product object
    const product = {
      product_name: data.product_name,
      price: parseFloat(data.price),
      description: data.description,
      discount: parseFloat(data.discount),
      quantity: parseFloat(data.quantity),
      image: product_image,
      rate: data.rate,
      subcategory_id: sub_category_id,
      category_id: category_id,
      sub_sub_category_id: sub_sub_category_id,
      created_date: formatted_date,
      updated_date: formatted_date,
    };

    // Log the product object to verify it
    console.log("Product object to be inserted:", product);

    // Insert product data into the database
    const sql = "INSERT INTO tbl_products SET ?";
    const response = await mysqlcon(sql, product);

    // Log the response from MySQL
    console.log("DB response:", response);

    if (response) {
      res.status(200).json({
        status: true,
        message: "Product created successfully",
        product: product,
      });
    } else {
      res.status(500).json({
        status: false,
        message: "Failed to create product",
      });
    }
  } catch (e) {
    console.error("Error:", e); // Log the error
    res.status(500).json({
      status: false,
      message: "Error completing task.",
      error: e.message,
    });
  }
};

module.exports.update_product = async function (req, res) {
  try {
    const {
      product_id,
      product_name,
      description,
      quantity,
      rate,
      discount,
      price,
      image,
    } = req.body;
    let imagePath = image;

    if (req.file) {
      imagePath = req.file.filename;
    }
    await mysqlcon(
      `UPDATE tbl_products SET 
        product_name = ?, description = ?, quantity = ?, rate = ?, discount = ?, price = ?, image = ?
        WHERE product_id = ?`,
      [
        product_name,
        description,
        quantity,
        rate,
        discount,
        price,
        imagePath,
        product_id,
      ]
    );

    res.json({ status: true, message: "Product updated successfully" });
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ status: false, message: error.message });
  }
};

module.exports.productDelete = async (req, res) => {
  try {
    let { product_id } = req.body;
    if (!product_id) {
      return res.status(401).json({
        message: "Please provide product ID",
      });
    }
    if (!Array.isArray(product_id)) {
      product_id = [product_id];
    }

    let sqlDelete = `DELETE FROM tbl_products WHERE product_id IN (${product_id.join(
      ","
    )})`;
    let resultDelete = await mysqlcon(sqlDelete);
    if (!resultDelete) {
      return res.status(200).json({
        message: "Error found",
      });
    } else {
      return res.status(201).json({
        message: "Products deleted successfully",
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Error",
    });
  }
};

module.exports.paymentCallback = async (req, res) => {
  try {
    console.log("Raw Request Body:", req.body);

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: "Invalid request data" });
    }

    const {
      order_id,
      orderAmount,
      requestedAmount,
      currency,
      txStatus,
      txMsg,
      txTime,
      txCode,
      checksum,
    } = req.body;

    const jsonData = JSON.stringify(req.body);

    // Insert into tbl_transactions
    const insertQuery = `
      INSERT INTO tbl_transactions 
      (order_id, orderAmount, requestedAmount, currency, txStatus, txMsg, txTime, txCode, checksum, response) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    await mysqlcon(insertQuery, [
      order_id || null,
      orderAmount || null,
      requestedAmount || null,
      currency || null,
      txStatus || null,
      txMsg || null,
      txTime || null,
      txCode || null,
      checksum || null,
      jsonData,
    ]);

    // Update tbl_purchase_item with transaction status
    const updateQuery = `
      UPDATE tbl_purchase_item 
      SET transaction_status = ? 
      WHERE order_id = ?
    `;

    await mysqlcon(updateQuery, [txStatus || "UNKNOWN", order_id]);

    res.json({
      message: "Callback received, data inserted, and status updated",
      data: req.body,
    });
  } catch (error) {
    console.error("Error inserting or updating data:", error);
    res
      .status(500)
      .json({
        message: "Error processing payment callback",
        error: error.message,
      });
  }
};

module.exports.getallproductsBYCategories = async (req, res) => {
  try {
    const { category_name, subcategory_name } = req.body;

    const dataSql = `
      SELECT p.*, 
             c.category_name, 
             sc.subcategory_name 
      FROM tbl_products p
      LEFT JOIN tbl_categories c ON p.category_id = c.category_id
      LEFT JOIN tbl_sub_categories sc ON p.subcategory_id = sc.id  
      WHERE c.category_name = ? AND sc.subcategory_name = ?
      ORDER BY p.created_date DESC`;

    const result = await mysqlcon(dataSql, [category_name, subcategory_name]);

    return res.status(200).send({
      message:
        result.length > 0 ? `Fetched ${result.length} records` : "NO DATA",
      status: "success",
      data: result,
    });
  } catch (e) {
    console.error("Error: ", e);
    res.status(500).json({
      status: false,
      message: "Error fetching products.",
      data: [],
    });
  }
};

// module.exports.getallproductsBYCategories = async (req, res) => {
//   try {
//     const { category_name, subcategory_name } = req.query;

//     let baseSql = `
//       SELECT p.*,
//              c.category_name,
//              sc.subcategory_name
//       FROM tbl_products p
//       LEFT JOIN tbl_categories c ON p.category_id = c.category_id
//       LEFT JOIN tbl_sub_categories sc ON p.subcategory_id = sc.id
//       WHERE 1=1
//     `;

//     // Add filters based on query parameters
//     if (category_name) {
//       baseSql += ` AND c.category_name = ${mysqlcon.escape(category_name)} `;
//     }

//     if (subcategory_name) {
//       baseSql += ` AND sc.subcategory_name = ${mysqlcon.escape(subcategory_name)} `;
//     }

//     baseSql += ` ORDER BY p.created_date DESC`;

//     const result = await mysqlcon(baseSql);

//     return res.status(200).send({
//       message: result.length > 0 ? `Fetched ${result.length} records` : "NO DATA",
//       status: "success",
//       data: result,
//     });
//   } catch (e) {
//     console.error("Error: ", e);
//     res.status(500).json({
//       status: false,
//       message: "Error fetching products.",
//       data: [],
//     });
//   }
// };
