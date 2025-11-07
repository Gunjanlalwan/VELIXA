
const mysqlcon = require("../Database/connection");
const dateTime = require('node-datetime')
const emailvalidator = require('email-validator')
const config = require('../Database/config');
const { sendEmail, transporter, sendOtpEmail } = require("../sendMail")
const otpGenerator = require("otp-generator");
const md5 = require('md5');
var dt = dateTime.create();
const jwt = require("jsonwebtoken");
var formatted_date = dt.format("Y-m-d H:M:S");

module.exports.signUp = async function (req, res) {
  try {
    const currentUTC = new Date();
    const istOffset = 5.5 * 60 * 60 * 1000;
    const istTime = new Date(currentUTC.getTime() + istOffset);
    const formattedIST = istTime.toISOString().slice(0, 19).replace('T', ' ');

    let { firstName, lastName, email, password, confirmPassword, phoneNo } = req.body;
    let errors = [];

    if (!firstName) errors.push('firstName');
    if (!lastName) errors.push('lastName');
    if (!email) {
      errors.push('email');
    } else if (!emailvalidator.validate(email)) {
      errors.push('email (invalid format)');
    }
    if (!password) errors.push('password');
    if (!confirmPassword) errors.push('confirmPassword');
    if (!phoneNo) errors.push('phoneNo');

    if (errors.length > 0) {
      return res.status(400).json({
        status: false,
        message: `The following fields are invalid or empty: ${errors.join(', ')}.`,
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ status: false, message: "Passwords do not match." });
    }

    let existEmailQuery = "SELECT id FROM tbl_user WHERE email = ?";
    let existingUser = await mysqlcon(existEmailQuery, email);

    if (existingUser.length !== 0) {
      return res.status(400).json({
        status: false,
        message: "Entered email already exists. Please use a different email.",
      });
    }

    var securityPin = otpGenerator.generate(8, { upperCaseAlphabets: true, specialChars: false });
    var newUser = {
      firstName,
      lastName,
      email,
      phoneNo,
      password: md5(password),
      confirmPassword: md5(confirmPassword),
      securityPin,
      createdDate: formattedIST,
      updatedDate: formattedIST,
    };

    let insertUserQuery = "INSERT INTO tbl_user SET ?";
    let response = await mysqlcon(insertUserQuery, [newUser]);

    if (response) {
      await sendEmail(newUser);
      return res.status(200).json({
        status: true,
        message: `Thank you for signing up, ${firstName} ${lastName}. A confirmation email has been sent to ${email}.`,
      });
    } else {
      return res.status(500).json({ status: false, message: "Something went wrong! Please try again later." });
    }
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
      error: error.message,
    });
  }
};

// module.exports.adminLogin = async function (req, res) {
//   const { email, password } = req.body;
//   try {
//     if (email && password) {
//       if (emailvalidator.validate(email)) {

//         let sql = "select id from tbl_admin where email =?"
//         let user_id = await mysqlcon(sql, [email])


//         if (Object.keys(user_id).length > 0) {
//           // let id = user_id[0].id;

//           let { id, type } = user_id[0];
//           let sql2 = "select password from tbl_admin where email =?"
//           let pass = await mysqlcon(sql2, [email])

//           if (pass[0].password === md5(password)) {
//             let sql2 = "select * from tbl_admin where email =?"
//             let result = await mysqlcon(sql2, [email])


//             let token = jwt.sign({ id }, config.JWT_SECRET_KEY, { expiresIn: config.JWT_EXPIRY_TIME })
//             if (token) {
//               var user_data = {
//                 user_id: user_id[0].id,
//                 email: email,
//                 password: md5(password),
//                 login_Time: new Date(),
//                 token: token
//               };
//               return res.status(200).json({
//                 message: `Login Successful ✅`,
//                 data: user_data,
//                 status: true
//               });
//             }
//           } else {
//             return res.status(200).json({
//               message: "password is not correct",
//               status: false,
//             })
//           }
//         } else {
//           return res.status(200).json({
//             "status": "true",
//             "message": "User does not exist"
//           })
//         }
//       } else {
//         return res.status(200).json({
//           "message": "Enter Valid Email id"
//         })
//       }
//     } else {
//       return res.status(400).json({
//         "status": false,
//         "message": "Enter all details"
//       })
//     }
//   } catch (error) {
//     console.log(error);
//     return res.json(500, {
//       message: "error",
//       error: error,
//     })
//   }
// }

module.exports.login = async function (req, res) {
  const { emailLogin, passwordLogin } = req.body;
  try {

    if (!emailvalidator.validate(emailLogin)) {
      return res.status(201).json({
        message: `Entered A valid Email`,
      });
    }
    let encryptedPassword = md5(passwordLogin)
    let sql = await mysqlcon(`SELECT * from tbl_user WHERE email = '${emailLogin}'`)
    if (sql[0] && sql[0].length !== 0) {
      let id = sql[0].id
      let token = jwt.sign({ id }, config.JWT_SECRET_KEY, { expiresIn: config.JWT_EXPIRY_TIME })
      if (sql[0].password === encryptedPassword) {
        return res.status(200).json({
          message: `Welcome ${sql[0].firstName} ${sql[0].lastName}`,
          token,
          expiresIn: config.JWT_EXPIRY_TIME,
          data: sql[0],
        });
      } else {
        return res.status(201).json({
          message: "Password Not Matched",
        });
      }
    } else {
      return res.status(201).json({
        message: "User Doesn't Exist!!!",
      });
    }

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: false,
      message: error.message,
      error: error.message,
    });
  }
}

module.exports.sendOTP = async function (req, res) {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        status: false,
        message: "Email is required.",
      });
    }

    const userQuery = "SELECT firstName, email, securityPin FROM tbl_user WHERE email = ?";
    const [user] = await mysqlcon(userQuery, [email]);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found or OTP unavailable.",
      });
    }

    const { firstName, securityPin } = user;

    if (!securityPin) {
      return res.status(400).json({
        status: false,
        message: "OTP not available for this user.",
      });
    }

    const result = await sendOtpEmail(email, firstName, securityPin);

    if (result.status) {
      return res.status(200).json({
        status: true,
        message: result.message,
      });
    } else {
      return res.status(500).json({
        status: false,
        message: result.message,
        error: result.error || null,
      });
    }
  } catch (error) {
    console.error("❌ Error during OTP sending:", error);
    return res.status(500).json({
      status: false,
      message: "Internal server error while sending OTP.",
      error: error.message,
    });
  }
};

module.exports.forgetPassword = async function (req, res) {
  try {
    const { otp, email, password, confirmPassword } = req.body;
    console.log("body", req.body);

    let errors = [];

    if (!otp) errors.push('otp');
    if (!password) errors.push('password');
    if (!confirmPassword) errors.push('confirmPassword');

    if (!email) {
      errors.push('email');
    } else if (!emailvalidator.validate(email)) {
      errors.push('email (invalid format)');
    }

    if (errors.length > 0) {
      return res.status(400).json({
        status: false,
        message: `The following fields are invalid or empty: ${errors.join(', ')}. Please provide valid data.`,
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        status: false,
        message: "Password and ConfirmPassword are not same.",
      });
    }

    // Fetch user (without destructuring)
    const result = await mysqlcon(
      "SELECT id, securityPin FROM tbl_user WHERE email = ?",
      [email]
    );

    const user = result && result[0];

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "No user found with this email.",
      });
    }

    if (user.securityPin !== otp) {
      return res.status(400).json({
        status: false,
        message: "Invalid OTP. Please try again.",
      });
    }

    const newPassword = md5(password);

    const newSecurityPin = otpGenerator.generate(8, {
      upperCaseAlphabets: true,
      specialChars: false,
    });

    const updateSql = await mysqlcon(
      `UPDATE tbl_user SET password = ?, securityPin = ? WHERE email = ?`,
      [newPassword, newSecurityPin, email]
    );

    if (updateSql.affectedRows > 0) {
      return res.status(200).json({
        status: true,
        message: "Password updated successfully.",
      });
    } else {
      return res.status(500).json({
        status: false,
        message: "Failed to update the password. Please try again later.",
      });
    }
  } catch (error) {
    console.error("Forget password error:", error);
    return res.status(500).json({
      status: false,
      message: "An internal error occurred. Please try again later.",
      error: error.message,
    });
  }
};

module.exports.all_websites_name = async function (req, res) {

  try {

    try {
      let sql = "SELECT * FROM tbl_type";
      let result = await mysqlcon(sql);
      return res.status(200).json({
        message: "Websites name Fetched Successfully✅",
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

module.exports.user= async function (req, res) {
    try {
      const userId = req.user;
      const query = "SELECT * FROM tbl_user WHERE id = ?";
      mysqlcon(query, [userId], (err, results) => {
        if (err) {
          console.error("Error fetching user data:", err);
          return res.status(500).json({ status: false, message: "Server error" });
        }
        if (results.length === 0) {
          return res.status(404).json({ status: false, message: "User not found" });
        }
        res.json({ status: true, data: results[0] });
      });
    } catch (error) {
      console.error("Unexpected error:", error);
      return res.status(500).json({ status: false, message: "Unexpected server error" });
    }
  },
  
  module.exports.updateUser= async function (req, res) {
    try {
      const userId = req.user;
      console.log(userId,"userId");
      
      const { password, newPassword, email, phone } = req.body;
      console.log(req.body);
      
      const checkQuery = "SELECT * FROM tbl_user WHERE id = ?";
      mysqlcon (checkQuery, [userId], (err, results) => {
        if (err || results.length === 0) {
          return res.status(400).json({ message: "User not found" });
        }
        const user = results[0];
        if (user.password !== md5(password)) {
          return res.status(400).json({ message: "Incorrect current password" });
        }
        const updateQuery = "UPDATE tbl_user SET password = ?, email = ?, phoneNo = ? WHERE id = ?";
        mysqlcon (updateQuery, [md5(newPassword), email, phone, userId], (err2) => {
          if (err2) {
            return res.status(500).json({ message: "Failed to update password" });
          }
          res.json({ message: "Password updated successfully" });
        });
      });
    } catch (error) {
      return res.status(500).json({ message: "Server error" });
    }
  }

