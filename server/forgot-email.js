

module.exports.sendEmail=async function(data,otp,res)
{
    const mail=require('nodemailer')
const transpoter=mail.createTransport({
    service:"gmail",
    port:"587",
    host:"smtp.gmail.com",
    auth:{
        user:"rakhiprajapati042001@gmail.com",
        pass:"qbsl cpcy ppai zdey"
    }
});

    let htmlContent = `
<div style="font-family: Arial, sans-serif; color: #333; background-color: #F4F4F4; padding: 20px;">
    <div
        style="max-width: 600px; margin: 0 auto; background-color: #FFFFFF; border-radius: 10px; overflow: hidden; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);">
        <div style="background-color: #010B13; padding: 20px; text-align: center; color: #FFFFFF;">
            <h2>Welcome</h2>
        </div>
        <div style="padding: 20px;">
            <p style="font-size: 18px;">Hi ${data.firstName || "User"},</p>
            <p>Thank you for signing up on our platform! We're excited to have you on board. Here is your secret
                verification code:</p>
            <div style="background-color: #F9F9F9; padding: 15px; border-radius: 5px; margin: 20px 0;">
                <h3 style="color: #333;">Verification Code</h3>
                <p><strong>Your secret key verification code:</strong> ${data.token}</p>
            </div>
            <p style="margin-top: 30px;">Please keep this information for your records. If you did not sign up for this
                account, please contact us immediately at <a href="mailto:support@yourwebsite.com"
                    style="color: #0066CC;">support@yourwebsite.com</a>.</p>
            <p style="margin-top: 30px;">Best regards,<br>[Your Website Name] Team</p>
        </div>
        <div style="background-color: #F4F4F4; padding: 10px 20px; text-align: center;">
            <p style="font-size: 12px; color: #777;">This email was sent to ${data.email}. If you have any questions,
                feel free to reply to this email or contact our support team.</p>
            <p style="font-size: 12px; color: #777;">[Your Website Name], [Your Company Address], [City, State, Zip
                Code]</p>
        </div>
    </div>
</div>`;

 // Generate dynamic HTML content with the data

    const mailOptions= {
        from:"gunjanlalwani2222@gmail.com",
        to:data.email,
        subject:"Profile Created Succesfully!",
         html: htmlContent
    }
   
    transpoter.sendMail(mailOptions,function(err,info){
     if(err){
            console.log(err)
            console.log("err")

        }else{
            console.log(info);
            console.log("info")

        }
    })
}




   
