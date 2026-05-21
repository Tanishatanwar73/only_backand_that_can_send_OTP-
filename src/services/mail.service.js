const transporter = require("../config/nodemailer");



// SEND EMAIL
exports.sendEmail = async (
    to,
    subject,
    text
) => {

    await transporter.sendMail({

        from: process.env.EMAIL_USER,

        to,

        subject,

        text

    });

};