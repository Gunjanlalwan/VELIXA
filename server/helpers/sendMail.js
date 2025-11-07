const nodemailer = require("nodemailer");
const ejs = require("ejs");
const path = require("path");

// ? Enable debug mode in transporter
let transporter = nodemailer.createTransport({
    host: 'smtpout.secureserver.net',
    port: 587,
    secure: false, 
    auth: {
        user: "support@oryko.in",
        pass: "LNB@oryko.in",
    },
    tls: {
        rejectUnauthorized: false,
    },
    debug: true,
    logger: true,
});

// ? Template Renderer
const renderTemplate = async (data, relativePath) => {
    try {
        const templatePath = path.join(__dirname, "../views", `${relativePath}.ejs`);
        console.log("Rendering email template from:", templatePath);
        const mailHTML = await ejs.renderFile(templatePath, data);
        console.log("Email template rendered successfully");
        return mailHTML;
    } catch (err) {
        console.error("? Error rendering email template:", err);
        throw err;
    }
};

// ? Mail sender
module.exports.mail = async (data, file) => {
    try {
        const htmlString = await renderTemplate(data, file);
        const mailOptions = {
            from: '"ORYKO" <support@oryko.in>',
            to: data.email,
            subject: data.subject,
            html: htmlString,
        };

        console.log("Sending email to:", data.email);
        transporter.sendMail(mailOptions, (err, info) => {
            if (err) {
                console.error("? Error in sending mail:", err);
            } else {
                console.log("? Message sent:", info.response);
                console.log("Email info:", info);
            }
        });
    } catch (err) {
        console.error("? Failed to send email:", err);
    }
};
