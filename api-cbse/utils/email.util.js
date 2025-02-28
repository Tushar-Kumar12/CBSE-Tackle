const nodeMailer = require('nodemailer')
const config = require('dotenv').config
config()
console.log(process.env.SMTP_FROM_EMAIL)
async function sendEmail(email, subject, body) {

    const transporter = nodeMailer.createTransport({
        service: "gmail",
        secure: true,
        port: process.env.SMTP_PORT,
        auth:{
            user: process.env.SMTP_FROM_EMAIL,
            pass: process.env.SMTP_PASSWORD
        }
    })
    const receiver={
        from:process.env.SMTP_FROM_EMAIL,
        to:email,
        subject:subject,
        html:body
    }
    transporter.sendMail(receiver,(error,emailResponse)=>{
        if(error)
        {
            console.log("Not send: "+error)
          
        }
        else {
            console.log("Send successfully")

        }
        
    })
    
}

module.exports = sendEmail

