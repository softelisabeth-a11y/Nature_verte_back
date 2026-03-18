import nodemailer from "nodemailer";

// Configuration du transporteur (ici exemple avec Gmail)
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // true pour le port 465, false pour 587
  auth: {
    user: process.env.EMAIL_USER, // ton adresse email
    pass: process.env.EMAIL_PASS, // ton mot de passe ou app password
  },
});

// Fonction générique d’envoi d’email
export const sendMail = async ({ to, subject, html, text }) => {
  try {
    const info = await transporter.sendMail({
      from: `"Verts Fleuris" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text
    });

    console.log("✅ Email envoyé:", info.messageId);
    return info;
  } catch (error) {
    console.error("❌ Erreur d’envoi d’email:", error);
    throw error;
  }
};

// import express from "express";
// import { sendMail } from "./utils/mailer.js";

// const app = express();

// app.use(express.json());

// app.post("/send-confirmation", async (req, res) => {
//   const { email, nom } = req.body;

//   try {
//     await sendMail({
//       to: email,
//       subject: "Confirmation de commande",
//       html: `
//         <h3>Bonjour ${nom},</h3>
//         <p>Votre commande a bien été enregistrée !</p>
//         <p>Merci pour votre confiance 🌿</p>
//       `,
//     });

//     res.status(200).json({ message: "Email envoyé avec succès" });
//   } catch (err) {
//     res.status(500).json({ error: "Erreur lors de l’envoi de l’email" });
//   }
// });

// app.listen(3000, () => console.log("🚀 Serveur lancé sur le port 3000"));
