const mysqlcon = require("../Database/connection");
const dateTime = require("node-datetime");
const emailvalidator = require("email-validator");
const config = require("../Database/config");
const sendMail = require("../sendMail");
var dt = dateTime.create();
var formatted_date = dt.format("Y-m-d H:M:S");

module.exports.create_categories = async function (req, res) {
  const data = req.body;
  const image = req.file; 

  try {
    // Validate input data
    if (!data.name || typeof data.name !== 'string' || data.name.trim() === '') {
      return res.status(400).json({
        status: false,
        message: "Category name is required.",
      });
    }

    // Initialize image field
    let category_image = null;

    // Assign image filename if the image is uploaded
    if (image) {
      category_image = image.filename; // Save the file name in the database
    }

    // Create the category object
    const categorie = {
      category_name: data.name,
      category_image: category_image,
      created_date: formatted_date,
      updated_date: formatted_date,
    };

    // Insert category data into the database
    const sql = "INSERT INTO tbl_categories SET ?";
    var response = await mysqlcon(sql, [categorie]);

    if (response) {
      res.status(200).json({
        status: true,
        message: "Category created successfully",
        category: categorie, // Optionally return the created category data
      });
    } else {
      res.status(500).json({
        status: false,
        message: "Something went wrong",
      });
    }
  } catch (e) {
    console.error('Error:', e);
    res.status(500).json({
      status: false,
      message: "Error completing the task.",
      error: e.message,
    });
  }
};

module.exports.all_categories = async function (req, res) {
  try {
    try {
      let sql = "SELECT * FROM tbl_categories";
      let result = await mysqlcon(sql);
      return res.status(200).json({
        message: "Categories Fetched Successfully✅",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({
        message: "error occurered",
        error: error,
      });
    }
  } catch (e) {
    console.log(e);
    res.status(500).json({
      status: false,
      message: "Error to complete task.",
      data: [],
    });
  }
};

module.exports.deleteProductByCategoryId = async function (req, res) {
  const { categoryId } = req.body; // Assume categoryId is sent in the request body

  if (!categoryId) {
    return res.status(400).json({
      message: "Category ID is required",
    });
  }

  try {
    // Check if the category exists
    const categoryCheckSql =
      "SELECT * FROM tbl_categories WHERE category_id = ?";
    const categoryResult = await mysqlcon(categoryCheckSql, [categoryId]);

    if (categoryResult.length === 0) {
      return res.status(404).json({
        message: `Category not found with ID ${categoryId}`,
      });
    }

    // Delete products that belong to the category
    const deleteProductSql = "DELETE FROM tbl_products WHERE category = ?";
    const deleteResult = await mysqlcon(deleteProductSql, [categoryId]);

    if (deleteResult.affectedRows > 0) {
      return res.status(200).json({
        message: "Category deleted successfully",
        deletedRows: deleteResult.affectedRows,
      });
    } else {
      return res.status(404).json({
        message: "No products found for the given category ID",
      });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "An error occurred while deleting products",
      error: error.message,
    });
  }
};

module.exports.updateCategory = async function (req, res) {
  const { categoryId, name } = req.body; // Assume categoryId and new name are sent in the request body

  if (!categoryId || !name) {
    return res.status(400).json({
      status: false,
      message: "Category ID and name are required",
    });
  }

  try {
    // Prepare the updated data
    const updated_date = new Date()
      .toISOString()
      .slice(0, 19)
      .replace("T", " "); // Format date as YYYY-MM-DD HH:MM:SS
    const updatedCategory = {
      name: name,
      updated_date: updated_date,
    };

    // Update the category
    const sql = "UPDATE tbl_categories SET ? WHERE category_id = ?";
    const response = await mysqlcon(sql, [updatedCategory, categoryId]);

    if (response.affectedRows > 0) {
      return res.status(200).json({
        status: true,
        message: "Category updated successfully",
      });
    } else {
      return res.status(404).json({
        status: false,
        message: `No category found with ID ${categoryId}`,
      });
    }
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      status: false,
      message: "Error to complete task.",
      error: e.message,
    });
  }
};

module.exports.allProductByCategory = async (req, res) => {
  try {
    const categoriesSql = "SELECT category_id, name FROM tbl_categories";
    const categoriesResult = await mysqlcon(categoriesSql);
    if (categoriesResult.length === 0) {
      return res.status(404).json({
        message: "No categories found",
      });
    }
    const productsPromises = categoriesResult.map(async (category) => {
      const productsSql = "SELECT * FROM tbl_products WHERE category = ?";
      const productsResult = await mysqlcon(productsSql, [
        category.category_id,
      ]);
      return {
        categoryName: category.name,
        products: productsResult,
      };
    });
    const categoriesWithProducts = await Promise.all(productsPromises);
    const response = categoriesWithProducts.map(
      ({ categoryName, products }) => ({
        category: categoryName,
        products: products,
      })
    );
    return res.status(200).json({
      message: "Get Categories Successfully",
      data: response,
    });
  } catch (err) {
    console.error("Error: ", err);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports.categories = async function (req, res) {
  try {
    const sql = "SELECT category_id, category_name FROM tbl_categories";
    const result = await mysqlcon(sql);

    return res.status(200).json({
      message: "Categories Fetched Successfully ✅",
      data: result,
    });
  } catch (error) {
    console.error("Category Fetch Error:", error);
    return res.status(500).json({
      message: "Error occurred while fetching categories",
      error,
    });
  }
};
