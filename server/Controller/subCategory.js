const mysqlcon = require("../Database/connection");
const dateTime = require("node-datetime");
const emailvalidator = require("email-validator");
const config = require("../Database/config");
const sendMail = require("../sendMail");
var dt = dateTime.create();

var formatted_date = dt.format("Y-m-d H:M:S");

module.exports.create_Sub_categories = async function (req, res) {
  try {
    const data = req.body;
    console.log("Received Data:", data); // Debugging log

    // Check required fields
    if (!data.subcategory_name || !data.category_id) {
      return res.status(400).json({
        status: false,
        message: "Subcategory name and category_id are required.",
      });
    }

    // Check if category_id exists
    const checkCategorySql = "SELECT * FROM tbl_categories WHERE category_id = ?";
    const categoryResponse = await mysqlcon(checkCategorySql, [data.category_id]);

    if (categoryResponse.length === 0) {
      return res.status(404).json({
        status: false,
        message: "Category not found.",
      });
    }

    // Handle image upload
    const imageFile = req.file;
    console.log("Uploaded Image:", imageFile); // Debugging log
    if (!imageFile) {
      return res.status(400).json({
        status: false,
        message: "Image file is required.",
      });
    }

    // Prepare subcategory data
    const subcategory = {
      subcategory_name: data.subcategory_name, // Ensure correct key
      category_id: data.category_id,
      image: imageFile.filename, // Store filename, not full path
      created_date: formatted_date,
      updated_date: formatted_date,
    };

    console.log("Subcategory Data:", subcategory); // Debugging log

    // Insert into database
    const sql = "INSERT INTO tbl_sub_categories SET ?";
    const response = await mysqlcon(sql, [subcategory]);

    if (response) {
      res.status(200).json({
        status: true,
        message: "Subcategory created successfully",
      });
    } else {
      res.status(500).json({
        status: false,
        message: "Something went wrong",
      });
    }
  } catch (e) {
    console.log(e);
    res.status(500).json({
      status: false,
      message: e.message,
      data: [],
    });
  }
};


module.exports.fetch_subcategories_by_category_id = async function (req, res) {
  try {
    const { category_id } = req.body; // Assuming category_id is provided in the request body

    if (!category_id) {
      return res.status(400).json({
        status: false,
        message: "Category ID is required.",
      });
    }

    // SQL query to fetch subcategories for a particular category ID
    const sql = `
      SELECT 
        sc.id AS id, 
        sc.subcategory_name AS subcategory_name, 
        c.category_id, 
        c.category_name AS category_name
      FROM 
        tbl_sub_categories sc
      LEFT JOIN 
        tbl_categories c
      ON 
        sc.category_id = c.category_id
      WHERE 
        c.category_id = ?
    `;

    const subcategories = await mysqlcon(sql, [category_id]);

    if (subcategories.length === 0) {
      return res.status(404).json({
        status: false,
        message: "No subcategories found for the given category.",
      });
    }

    // Group subcategories by category_id and name
    const groupedCategories = subcategories.reduce((acc, curr) => {
      const { category_id, name, id, subcategory_name } = curr;

      // Check if the category already exists in the accumulator
      const existingCategory = acc.find(
        (item) => item.category_id === category_id && item.name === name
      );


      if (existingCategory) {
        // Add subcategory to the existing category
        existingCategory.subcategories.push({ id, subcategory_name });
      } else {
        // Add a new category with its first subcategory
        acc.push({
          category_id,
          name,
          subcategories: [{ id, subcategory_name }],
        });
      }

      return acc;
    }, []);

    // Return the grouped response
    return res.status(200).json({
      status: true,
      message: "Categories and subcategories fetched successfully.",
      data: groupedCategories,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: false,
      message: "Error occurred while fetching categories and subcategories.",
      error: error,
    });
  }
};

module.exports.all_subcategories = async function (req, res) {
  try {
    // SQL query to fetch categories, subcategories, and products
    const sql = `
      SELECT 
        c.category_id, 
        c.category_name AS name,
        c.category_image,
        sc.id AS subcategory_id, 
        sc.subcategory_name, 
        sc.image AS subcategory_image,
        p.product_id,
        p.product_name,
        p.image,
        p.price,
        p.discount_percentage,
        p.final_rate,
        p.size
      FROM 
        tbl_categories c
      LEFT JOIN 
        tbl_sub_categories sc ON sc.category_id = c.category_id
      LEFT JOIN 
        tbl_products p ON p.subcategory_id = sc.id
    `;

    const result = await mysqlcon(sql);

    if (result.length === 0) {
      return res.status(404).json({
        status: false,
        message: "No data found.",
      });
    }

    // Grouping data
    const groupedCategories = result.reduce((acc, curr) => {
      const { category_id, name, category_image, subcategory_id, subcategory_name, subcategory_image, product_id, product_name, image, price,discount,rate,size } = curr;

      // Find existing category
      let existingCategory = acc.find((item) => item.category_id === category_id);
      if (!existingCategory) {
        existingCategory = {
          category_id,
          name,
          category_image,
          subcategories: [],
        };
        acc.push(existingCategory);
      }

      // Find existing subcategory inside the category
      let existingSubcategory = existingCategory.subcategories.find((sub) => sub.subcategory_id === subcategory_id);
      if (!existingSubcategory) {
        existingSubcategory = {
          subcategory_id,
          subcategory_name,
          subcategory_image,
          products: [],
        };
        existingCategory.subcategories.push(existingSubcategory);
      }

      // Add product to the subcategory
      if (product_id) {
        existingSubcategory.products.push({
          product_id,
          product_name,
          image,
          price,
          discount,
          rate,
          size
        });
      }

      return acc;
    }, []);

    // Return the grouped response
    return res.status(200).json({
      status: true,
      message: "Categories, subcategories, and products grouped successfully.",
      data: groupedCategories,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: false,
      message: "Error occurred while fetching data.",
      error: error.message,
    });
  }
};

