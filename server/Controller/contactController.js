const mysqlcon = require("../Database/connection");
const dateTime = require('node-datetime')
const emailvalidator = require('email-validator')
const sendMail = require("../contact-email")
var dt = dateTime.create();
var formatted_date = dt.format("Y-m-d H:M:S");

module.exports.Contact = async (req, res) => {
  try {
    var data = req.body;
    if (data) {

      // Define required fields
      const requiredFields = ['name', 'email', 'phoneNo', 'message'];

      const missingFields = requiredFields.filter(field => !data[field]);

      if (missingFields.length > 0) {
        // Return a response if any required fields are missing
        return res.status(400).json({
          status: false,
          message: `Please provide all required fields: ${missingFields.join(', ')}`,
          
        });
      }

  // Validate phone number
  const phoneNo = data.phoneNo.toString(); 
  const phoneNoRegex = /^\d{10}$/;
  if (!phoneNoRegex.test(phoneNo)) {
    return res.status(400).json({
      status: false,
      message: "Please enter a 10-digit phone number",     
    });
  }
      if (data.email && emailvalidator.validate(data.email)) {
        var user_data = {
          name: data.name,
          email: data.email,
          phoneNo: data.phoneNo,
          message: data.message,
          createdDate: formatted_date,
          // updated_on: formatted_date,

        };
        sql = "INSERT INTO tbl_contact_us SET ?";
        var response = await mysqlcon(sql, [user_data]);

        if (response) {
          sendMail.sendEmail(user_data);
          res.status(200).json({
            status: true,
            message: "Thank You for your response.We will get back to you soon.",          
          })
        } else {
          res.status(201).json({
            status: false,
            message: "Error to contact us",
          });
        }
      }
      else {
        res.status(201).json({
          status: false,
          message: "Please Enter a Valid EmailId",         
        });
      }
    }
    else {
      res.status(201).json({
        status: false,
        message: "Data not found. Please provide valid data",
  
      });
    }
  } catch (e) {
    console.log(e);
    res.status(500)
      .json({ status: false, message: "Error to complete task.", data: [] });
  }
}

// Read Update Api 👇
module.exports.readContact = async function (req, res) {
  try {
    let { id } = req.body;
    let sql = "SELECT * FROM tbl_contact_us WHERE id = ?";
    let result = await mysqlcon(sql, [id]);
    return res.status(200).json({
      message: "Data Fetched Successfully✅",
      data: result[0],
    });
  } catch (error) {
    return res.status(500).json({
      message: "error occurered",
      error: error,
    });
  }
};

// 👇Delete Api 👇
module.exports.deleteContact = async function (req, res) {
  try {
    let { id } = req.body;

    let sql = "DELETE FROM tbl_contact_us WHERE id = ?";
    let result = await mysqlcon(sql, [id]);


    if (result) {
      return res.status(200).json({
        message: "Delete Successfully✅",
      });
    } else {
      return res.status(201).json({
        message: "Error while Deleting",
      });
    }
  } catch (error) {
    return res.status(500).json({
      message: "error occurered",
      error: error,
    });
  }
};
