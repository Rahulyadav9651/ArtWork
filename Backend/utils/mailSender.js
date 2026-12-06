// const nodemailer = require("nodemailer");

// const mailSender = async (email, title, body) => {
//     try{
//             let transporter = nodemailer.createTransport({
//                 host:process.env.MAIL_HOST,
//                 auth:{
//                     user: process.env.MAIL_USER,
//                     pass: process.env.MAIL_PASS,
//                 }
//             })


//             let info = await transporter.sendMail({
//                 from: 'StudyNotion || CodeHelp - by Rahul',
//                 to:`${email}`,
//                 subject: `${title}`,
//                 html: `${body}`,
//             })
//             console.log(info);
//             return info;
//     }
//     catch(error) {
//         console.log(error.message);
//     }
// }


// module.exports = mailSender;





import { BrevoClient } from "@getbrevo/brevo";

const brevo = new BrevoClient({
  apiKey: process.env.BREVO_API_KEY,
});

const mailSender = async (email, title, body) => {
  try {
    // Validate email content before calling Brevo
    if (!email || !title || !body?.trim()) {
      throw new Error(
        "Missing email, subject, or HTML email content"
      );
    }

    if (!process.env.BREVO_FROM_EMAIL) {
      throw new Error("BREVO_FROM_EMAIL is not configured");
    }

    const result =
      await brevo.transactionalEmails.sendTransacEmail({
        subject: title,

        htmlContent: body,

        textContent: "Thank you for using Artify.",

        sender: {
          name: "Artify",
          email: process.env.BREVO_FROM_EMAIL,
        },

        to: [{ email }],
      });

    console.log(
      "Email sent successfully:",
      result.messageId
    );

    return result;

  } catch (error) {
    console.error("Brevo email error:", {
      statusCode: error.statusCode,
      message: error.message,
      body: error.body,
    });

    throw error;
  }
};

export default mailSender;

