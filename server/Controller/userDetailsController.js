const mysqlcon = require("../Database/connection");
const dateTime = require('node-datetime')
const emailvalidator = require('email-validator')
var dt = dateTime.create();
var formatted_date = dt.format("Y-m-d H:M:S");

module.exports.add_user_information = async function (req, res) {
    const data = req.body;
    const user=req.user
    console.log(user,data,"user");
    
  
    try {
  
        if(!data.first_name || !data.last_name|| !data.phone||!data.state|| !data.country|| !data.description|| !data.postal_code|| !data.address|| !data.city){
            return res.status(404).json({
              message:"please fiil all required filled"
            })
          }
      const email = data.email;
      if (!email || !emailvalidator.validate(email)) {
        return res.status(400).json({
          status: false,
          message: "Invalid email format",
        });
      }
  
      // Validate phone number format (example for 10-digit numbers)
      const phoneRegex = /^\d{10}$/;
      if (!data.phone || !phoneRegex.test(data.phone)) {
        return res.status(400).json({
          status: false,
          message: "Invalid phone number format. It should be a 10-digit number.",
        });
      }
      var user_information = {
      user_id:user,
      first_name: data.first_name,
      last_name: data.last_name,
      email:data.email,
      phone: data.phone,
      state:data.state,
      country:data.country,
      description:data.description,
      postal_code: data.postal_code,
      address:data.address,
       city:data.city,
        created_date: formatted_date,
        updated_date: formatted_date,
      };
  
      const sql = "INSERT INTO tbl_user_details SET ?";
      var response = await mysqlcon(sql, [user_information]);
  
      if (response) {
        res.status(200).json({
          status: true,
          message: "Information saved successfully",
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
  
  module.exports.card_details = async (req, res) => {
    try {
        const user=req.user
      let data = req.body;

      if (!data.cardholder_name || !data.card_number || !data.cvv || !data.expiry_date) {
        return res.status(400).json({
          message: "All fields are required"
        });
      }
      const details = {
        
        user_id :user,
        cardholder_name:data.cardholder_name,
        card_number:data.card_number,
        cvv:data.cvv,
        expiry_date:data.expiry_date,
        created_date: formatted_date,
        updated_date: formatted_date,
      };
      const sql = "INSERT INTO tbl_card_details SET ?";
      const result = await mysqlcon(sql, [details]);
      if (result && result.affectedRows > 0) {
        return res.status(200).json({
          message: "Card details saved successfully"
        });
      } else {
        return res.status(404).json({
          message: "Failed to insert card details"
        });
      }
    } catch (err) {
      console.error("Error:", err);
      return res.status(500).json({
        message: "An error occurred while processing your request."
      });
    }
  };