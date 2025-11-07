const mail=require('nodemailer')
module.exports.sendEmail=async function(data,otp,res)
{
    
const transpoter=mail.createTransport({
    service:"gmail",
    port:"587",
    host:"smtp.gmail.com",
    auth:{
        user:"rakhiprajapati042001@gmail.com",
        pass:"qbsl cpcy ppai zdey"
    }
})

 // Generate dynamic HTML content with the data
let htmlContent = `
         <div style="font-family: Arial, sans-serif; color: #333; background-color: #F4F4F4; padding: 20px;">
    <div style="max-width: 600px; margin: 0 auto; background-color: #FFFFFF; border-radius: 10px; overflow: hidden; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);">
        <div style="background-color: #010B13; padding: 20px; text-align: center; color: #FFFFFF;">
            <h2>Welcome</h2>
        </div>
        <div style="padding: 20px;">
            <p style="font-size: 18px;">Hello ${data.name || 'Valued User'},</p>
            <p> OTP FOR CHANGE PASSWORD</p>
            <div style="background-color: #F9F9F9; padding: 15px; border-radius: 5px; margin: 20px 0;">
                <h3 style="color: #333;">Your Information</h3>
        <p><strong>Email:</strong> ${data.email || 'Not Available'}</p>
        <p><strong>Phone:</strong> ${data.phoneNo || 'Not Available'}</p>
        <p><strong>Message:</strong> ${data.message || 'No Message Provided'}</p>
            </div>
            <a href="../Client/decibullz.com/decibullz.com/index.html">
                <button style="background-color: black; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer;">Check Now</button>
            </a>
            <p style="margin-top: 30px;">
                Please keep this information for your records. If you did not sign up for this account, please contact us immediately at
                <a href="mailto:velixa@website.com" style="color: #0066CC;">demo@yourwebsite.com</a>.
            </p>
            <p style="margin-top: 30px;">Best regards,<br>[Demo] Team</p>
        </div>
        <div style="background-color: #F4F4F4; padding: 10px 20px; text-align: center;">
            <p style="font-size: 12px; color: #777;">This email was sent to ${data.email}. If you have any questions, feel free to reply to this email or contact our support team.</p>
            <p style="font-size: 12px; color: #777;">[Demo], [Demo], [Demo]</p>
        </div>
    </div>
</div>
    `;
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




   
