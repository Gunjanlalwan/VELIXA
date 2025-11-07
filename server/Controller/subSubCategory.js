
const mysqlcon = require("../Database/connection");
const dateTime = require('node-datetime')
const emailvalidator = require('email-validator')
const config = require('../Database/config');
const sendMail = require("../sendMail")
var dt = dateTime.create();

var formatted_date = dt.format("Y-m-d H:M:S");

module.exports.create_sub_Sub_categories = async function (req, res) {
    const data = req.body;
  
    try {
      // Check if name and category_id are provided in the request
      if (!data.name || !data.category_id ||  !data.sub_category_id) {
        return res.status(400).json({
          status: false,
          message: "Subcategory name and category_id are required.",
        });
      }
  
      // Check if the category_id exists in the categories table
      const checkCategorySql = "SELECT * FROM tbl_categories WHERE category_id = ? ";
      const categoryResponse = await mysqlcon(checkCategorySql, [data.category_id]);
  
      if (categoryResponse.length === 0) {
        return res.status(404).json({
          status: false,
          message: "Category not present in the category table.",
        });
      }

      const checkSubCategorySql = "SELECT * FROM tbl_sub_categories WHERE id = ? ";
      const subcategoryResponse = await mysqlcon(checkCategorySql, [data.sub_category_id]);
  
      if (subcategoryResponse.length === 0) {
        return res.status(404).json({
          status: false,
          message: "SubCategory not present in the Subcategory table.",
        });
      }
  
      // Create the subcategory object
      var subsubcategory = {
        sub_sub_category_name: data.name,
        category_id: data.category_id,  // Linking subcategory to a category
        sub_category_id: data.sub_category_id,  
        created_date: formatted_date,   // Assuming formatted_date is set elsewhere
        updated_date: formatted_date,
      };
  
      // SQL query to insert the subcategory into the database
      const sql = "INSERT INTO tbl_sub_sub_categories SET ?";
      var response = await mysqlcon(sql, [subsubcategory]);
  
      // Handle response after insertion
      if (response) {
        res.status(200).json({
          status: true,
          message: "SubSubcategory created successfully",
        });
      } else {
        res.status(201).json({
          status: false,
          message: "Something went wrong",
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
  
  
  
  module.exports.fetch_subsubcategories_by_category_id = async function (req, res) {
    const categoryId = req.body.category_id;  
  
    try {
      if (!categoryId) {
        return res.status(400).json({
          status: false,
          message: "category_id is required",
        });
      }
  
      let sqlSubcategories = "SELECT * FROM tbl_sub_sub_categories WHERE category_id = ?";
      let subcategories = await mysqlcon(sqlSubcategories, [categoryId]);
  
      if (subcategories.length === 0) {
        return res.status(404).json({
          status: false,
          message: `No subcategories found for category with ID ${categoryId}`,
        });
      }
  
      // Return the subcategories for the given category
      return res.status(200).json({
        status: true,
        message: `Subcategories fetched successfully for category ID ${categoryId}`,
        data: subcategories,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        status: false,
        message: "Error occurred while fetching subcategories.",
        error: error,
      });
    }
  };
  
  module.exports.all_subSubcategories = async function (req, res) {
     
  
    try {
      
  
      let sqlSubcategories = "SELECT * FROM tbl_sub_sub_categories ";
      let subcategories = await mysqlcon(sqlSubcategories);
  
      if (subcategories.length === 0) {
        return res.status(404).json({
          status: false,
          message: `No subcategories found `,
        });
      }
  
      // Return the subcategories for the given category
      return res.status(200).json({
        status: true,
        message: `SubSubcategories fetched successfully `,
        data: subcategories,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        status: false,
        message: "Error occurred while fetching subcategories.",
        error: error,
      });
    }
  };
  