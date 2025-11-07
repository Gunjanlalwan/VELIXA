const mysqlcon = require("../Database/connection");
const emailvalidator = require('email-validator')
const config = require('../Database/config');
const otpGenerator = require("otp-generator");
const md5 = require('md5');
const jwt = require("jsonwebtoken");
const send_mail = require("../helpers/sendMail")
const path=require("path")
const { sendEmail, transporter, sendOtpEmail } = require("../helpers/sendOtpMail")

module.exports.adminLogin = async (req, res) => {
  const {email, password } = req.body;
  console.log("PPPPP");
  
  try {
    if (!email || !password) {
      return res.status(400).json({ status: false, message: "Email and password are required." });
    }

    if (!emailvalidator.validate(email)) {
      return res.status(400).json({ status: false, message: "Invalid email format." });
    }

    const sql = "SELECT * FROM tbl_admin WHERE email = ?";
    const result = await mysqlcon(sql, [email]);

    if (result.length === 0) {
      return res.status(404).json({ status: false, message: "Admin not found." });
    }

    const admin = result[0];

    if (admin.password !== md5(password)) {
      return res.status(401).json({ status: false, message: "Incorrect password." });
    }

    // Generate JWT token with admin role
    const token = jwt.sign(
      { id: admin.id, email: admin.email, role: 'admin' },
      config.JWT_SECRET_KEY,
      { expiresIn: config.JWT_EXPIRY_TIME }
    );
console.log(token,"token");

    return res.status(200).json({
      status: true,
      message: "Admin login successful ✅",
      token,
      admin: {
        name: admin.name,   
      }
    });

  } catch (error) {
    console.error("Admin login error:", error);
    return res.status(500).json({ status: false, message: "Internal server error" });
  }
};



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
      var page_path = path.join(__dirname, '../views/signup.ejs');
      console.log(page_path);
      send_mail.mail({ email: newUser.email, password: req.body.password, subject: "Thank You For Register" }, 'signup');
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
module.exports.login = async function (req, res) {
  const { emailLogin, passwordLogin } = req.body;
  try {
    if (!emailvalidator.validate(emailLogin)) {
      return res.status(400).json({
        message: `Please enter a valid email address.`,
      });
    }
    const encryptedPassword = md5(passwordLogin);
    const sql = await mysqlcon(`SELECT * FROM tbl_user WHERE email = '${emailLogin}'`);
    if (sql[0] && sql[0].length !== 0) {
      const user = sql[0];
      if (user.password !== encryptedPassword) {
        return res.status(401).json({
          message: "Incorrect password.",
        });
      }
      const token = jwt.sign({ id: user.id }, config.JWT_SECRET_KEY, {
        expiresIn: config.JWT_EXPIRY_TIME,
      });
      return res.status(200).json({
        message: `Welcome ${user.firstName} ${user.lastName}`,
        token,
        expiresIn: config.JWT_EXPIRY_TIME,
        data: user,
      });
    } else {
      return res.status(404).json({
        message: "User does not exist.",
      });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: false,
      message: "Server Error: " + error.message,
    });
  }
};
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
    console.error(":x: Error during OTP sending:", error);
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