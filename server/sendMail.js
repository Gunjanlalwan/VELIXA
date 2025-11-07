const nodemailer = require('nodemailer')

let transporter = nodemailer.createTransport({
  service:"gmail",
    port:"587",
    host:"smtp.gmail.com",
    auth:{
        user:"rakhiprajapati042001@gmail.com",
        pass:"qbsl cpcy ppai zdey"
    },
    tls: {
        rejectUnauthorized: false,
    },
    debug: true,
    logger: true,
});


module.exports.sendEmail = async function (data, otp, res) {
    // Generate dynamic HTML content with the data
    let htmlContent = `
         <div style="font-family: Arial, sans-serif; color: #333;">
            <h2 style="color: #010B13;">Welcome to !</h2>
            <p>Hi ${data.firstName || 'User'},</p>
            <p>Thank you for signing up on our platform! We're excited to have you on board. Here are your details:</p>

            <div>
                <h3 style="color: #333;">User Details</h3>
                <p><strong>Name:</strong> ${data.firstName || 'N/A'} ${data.lastName || 'N/A'}</p>
                <p><strong>Email:</strong> ${data.email || 'N/A'}</p>
                <p><strong>Phone:</strong> ${data.phoneNo || 'N/A'}</p>
                <p><strong>password:</strong> ${data.password || 'N/A'}</p>
            </div>
            <p style="margin-top: 30px;">Best regards,<br>Lashify Support Team</p>

            <div style="margin-top: 40px; border-top: 1px solid #e0e0e0; padding-top: 20px;">
                <p style="font-size: 12px; color: #777;">This email was sent to ${data.email}. If you have any questions, feel free to reply to this email or contact our support team.</p>
                <p style="font-size: 12px; color: #777;">Lashify Support Team </p>
            </div>
        </div>
    `;
    const mailOptions = {
        from: "support@velixa.in",
        to: data.email,
        subject: "Profile Created Succesfully!",
        html: htmlContent
    }

    transporter.sendMail(mailOptions, function (err, info) {
        if (err) {
            console.error("Error sending email:", err);
        } else {
            console.log("Email sent successfully:", info.response);
        }
    });
}

module.exports.sendOtpEmail = function (email, firstName, securityPin) {
    return new Promise((resolve, reject) => {
        // Generate dynamic HTML content
        let htmlContent = `
        <div style="font-family: Arial, sans-serif; color: #333; background-color: #F4F4F4; padding: 20px;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #FFFFFF; border-radius: 10px; overflow: hidden; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);">
                <div style="background-color: #010B13; padding: 20px; text-align: center; color: #FFFFFF;">
                    <h2>Welcome</h2>
                </div>
                <div style="padding: 20px;">
                    <p style="font-size: 18px;">Hi ${firstName || "User"},</p>
                    <p>You requested to reset your password. Use the OTP below to proceed:</p>
                    <div style="background-color: #F9F9F9; padding: 15px; border-radius: 5px; margin: 20px 0;">
                        <h3>OTP: ${securityPin}</h3>
                    </div>
                    <p>If you didn't request this, please contact us at <a href="support@velixastore.com" style="color: #0066CC;">support@velixastore.com</a>.</p>
                    <p>Best regards,<br>Velixa Team</p>
                </div>
                <div style="background-color: #F4F4F4; padding: 10px 20px; text-align: center;">
                    <p style="font-size: 12px; color: #777;">This email was sent to ${email}. If you have any questions, feel free to contact our support team.</p>
                </div>
            </div>
        </div>`;

        const mailOptions = {
            from: "support@velixa.in",
            to: email,
            subject: "OTP for Password Change!",
            html: htmlContent
        };

        // Send email
        transporter.sendMail(mailOptions, function (err, info) {
            if (err) {
                console.error("Error sending email:", err);
                return resolve({
                    status: false,
                    message: "Failed to send OTP. Please try again.",
                    error: err.message,
                });
            } else {
                console.log("Email sent successfully:", info.response);
                return resolve({
                    status: true,
                    message: "OTP sent successfully to your email.",
                });
            }
        });
    });
}






