
const mysqlcon = require("../Database/connection");
const dateTime = require('node-datetime')
const emailvalidator = require('email-validator')
const config = require('../Database/config');
const sendMail = require("../sendMail");
const moment = require('moment');

const express = require('express');
const QRCode = require('qrcode');
const bodyParser = require('body-parser');
const path = require('path');
const { authenticator } = require('otplib');  


// Middleware to parse incoming JSON requests


module.exports.generate_qrcode = async function (req, res) {
  const { email, name } = req.body;
try{
  if (!email || !name) {
    return res.status(400).send('Please provide an email or name');
  }
  const data =  name || email;
  const secret = authenticator.generateSecret();
  const expiryTime = moment().add(5, 'minutes').toISOString();  

  const sql = `UPDATE auth_factor_login SET secret = ?, expiryTime = ? WHERE email = ?;`;
  var result =mysqlcon(sql, [secret, expiryTime,email])

  if (!result) {
    console.error('Error saving user data to the database:', err);
    return res.status(500).send('Error saving user data');
  }
  
  // Generate the OTP URL (This is used in the QR code)
  const otpAuthUrl = authenticator.keyuri(data, 'ubank.live', secret);

    const qrCodeBuffer = await QRCode.toBuffer(otpAuthUrl, { type: 'png' });
    res.set('Content-Type', 'image/png');
    res.send(qrCodeBuffer);

  } catch (err) {
    return res.status(500).send('Error generating QR code');
  }
};

// For OTP verification (to verify the code entered by the user)
// module.exports.verify_otp = function (req, res) {
//   const {secret, otp } = req.body; // secret is the shared secret, otp is the code entered by the user

//   const isValid = authenticator.verify({ token: otp,secret });

//   if (isValid) {
//     res.status(200).send('OTP Verified Successfully!');
//   } else {
//     res.status(400).send('Invalid OTP');
//   }
// };


module.exports.verify_otp = async function (req, res) {
  const { email, otp } = req.body;  // Assuming user provides their email and OTP
  try {
  if (!otp || !email) {
    return res.status(400).send('Please provide both the email and OTP');
  }
     const sql = "SELECT * FROM auth_factor_login WHERE email = ?";
    const result = await mysqlcon(sql, [email]);

    if (result.length === 0) {
      return res.status(404).send('User not found');
    }
    const user = result[0];
    const currentTime = moment();
    const expiryTime = moment(user.expiryTime);  

    if (currentTime.isAfter(expiryTime)) {
      return res.status(400).send('The QRcode has expired');
    }

    const isValid = authenticator.verify({ token: otp, secret: user.secret });

    if (isValid) {
      return res.status(200).send('OTP Verified Successfully!');
    } else {
      return res.status(400).send('Invalid OTP');
    }

  } catch (error) {
    console.error('Error verifying OTP:', error);
    return res.status(500).send('Internal Server Error');
  }
};

