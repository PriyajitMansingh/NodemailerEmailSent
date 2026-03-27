// import nodemailer from "nodemailer"
// export const sendEmail=async(req,res)=>{
//     let testAccount=nodemailer.createTestAccount()
//     const transporter = nodemailer.createTransport({
//   host: "smtp.ethereal.email",
//   port: 587,
//   secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
//   auth: {
//     user: "jennyfer.harvey@ethereal.email",
//     pass: 	"eRdCxaKz9SbA4ABvkT",
//   },
// });

// try {
//   const info = await transporter.sendMail({
//     from: '"Example Team" <team@example.com>', // sender address
//     to: "stuntersingh81@gmail.com", // list of recipients
//     subject: "Hello", // subject line
//     text: "Hello world?", // plain text body
//     html: "<b>Hello world?</b>", // HTML body
//   });

//   console.log("Message sent: %s", info.messageId);
//   // Preview URL is only available when using an Ethereal test account
//   console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
// } catch (err) {
//   console.error("Error while sending mail:", err);
// }
// }



import nodemailer from "nodemailer";

export const sendEmail = async (req, res) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "stuntersingh81@gmail.com",
      pass: "vhvq pyqu gjcu rqbl", // App password
    },
  });

  try {
    const info = await transporter.sendMail({
      from: '"Stunter" <stuntersingh81@gmail.com>', // ✅ sender
      to: "priyajitmansingh3@gmail.com", // ✅ receiver
      subject: "Hello",
      text: "Hello Priyajit!",
      html: "<b>Hello Priyajit!</b>",
    });

    console.log("Message sent:", info.messageId);
    res.send("Email sent successfully");
  } catch (err) {
    console.error("Error:", err);
    res.status(500).send("Error sending email");
  }
};