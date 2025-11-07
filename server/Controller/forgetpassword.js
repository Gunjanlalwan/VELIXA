const mysqlcon = require("../Database/connection");
const dateTime = require('node-datetime')
const emailvalidator = require('email-validator')
const config = require('../Database/config');
const sendMail = require("../forgot-email")
const path = require("path");
const Md5 = require('md5');
var dt = dateTime.create();
const jwt = require("jsonwebtoken");
var formatted_date = dt.format("Y-m-d H:M:S");

module.exports.tokenMail = async function (req, res) {
  const { email } = req.body;
  console.log(req.body)
  try {
    const sql = "SELECT * FROM tbl_user WHERE email = ?";
    const result = await mysqlcon(sql, [email]);

    if (result.length === 0) {
      return res.status(404).json({ message: 'Email Not found.' });
    }
    const verificationToken = result[0].security_password;
    console.log(result, "verificationToken");

    //   var page_path = path.join(__dirname, '../views/forgetpassword.ejs');
    //   console.log(page_path);

    sendMail.sendEmail({ email: email, token: verificationToken, subject: 'Password Reset' }, 'forgetpassword')
    return res.status(200).json({ message: 'Email sent successfully.' });

  } catch (error) {
    console.error('Database error:', error);
    return res.status(500).json({ message: 'Database error.' });
  }
}

module.exports.forgotPassword = async function (req, res) {
  try {
    const { newpassword, confirmPassword, userVerificationToken } = req.body;
    console.log(req.body)
    if (!newpassword || !confirmPassword || !userVerificationToken) {
      return res.status(400).json({ message: 'Please provide password, confirmPassword, and userVerificationToken.' });
    } else if (newpassword !== confirmPassword) {
      return res.status(400).json({ message: 'Password and confirmPassword do not match.' });
    } else {
      let sql = "SELECT security_password FROM `tbl_user` WHERE security_password = ?;";
      const dbResult = await mysqlcon(sql, [userVerificationToken]);
      console.log(dbResult, "dbResult");

      if (dbResult.length === 0) {
        return res.status(404).json({ message: 'User not found.' });
      }

      const dbVerificationToken = dbResult[0].security_password;
      if (userVerificationToken === dbVerificationToken) {
        let details = {
          password: Md5(newpassword),
          confirmPassword: Md5(newpassword)
        };
        let sql2 = "UPDATE tbl_user SET ? WHERE security_password = ?"
        let result = await mysqlcon(sql2, [details, userVerificationToken]);
        if (result.length === 0) {
          return res.status(200).json({ message: 'Password changed not successfully.' });
        } else {
          return res.status(200).json({ message: 'Password changed successfully.' });
        }
      } else {
        return res.status(400).json({ message: 'Verification tokens do not match.' });
      }
    }
  } catch (error) {
    return res.status(500).json({
      message: 'An error occurred.',
      error: error,
    });
  }
}