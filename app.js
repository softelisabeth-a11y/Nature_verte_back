const express = require("express");
require("dotenv").config();
const cors = require("cors");
const { kkiapay } = require("@kkiapay-org/nodejs-sdk");

const { sequelize } = require("./models");
const app = express();
const PORT = process.env.PORT || 5000;
const partenaireRoutes = require("./routes/private/partenaire");
const clientProRoutes = require("./routes/private/clientPro");
const clientRoutes = require("./routes/public/client");
const commandeProRoutes = require("./routes/private/commandePro");
const livraisonProRoutes = require("./routes/private/livraisonPro");
const authRoutes = require("./routes/private/auth");
const seedAdmin = require("./scripts/seedAdmin");
const boutiqueRoutes = require("./routes/public/boutique");
const commandeMedaillesRoutes = require("./routes/private/commandeMedailles");
const livraisonVfMedaillesRoutes = require("./routes/private/livraisonVfMedailles");
const factureVf = require("./routes/private/factureVf");
const bordereauLivraisonVf = require("./routes/private/bordereauLivraisonVf");
const categorieProduit = require("./routes/private/categorieProduit");
const categorieProduitPublic = require("./routes/public/categorieProduit");
const categorieProduitPrivate = require("./routes/private/categorieProduit");
const produitsPrivate = require("./routes/private/produits");
const produitsPublic = require("./routes/public/produits");
const photoProduit = require("./routes/private/photoProduit");
const photoProduitPublic = require("./routes/public/photoProduit");
const detailCmdeVfMeda = require("./routes/private/detailCmdeVfMeda");
const detailLivVfMeda = require("./routes/private/detailLivVfMeda");
const rejetBoutique = require("./routes/private/rejetBoutique");
const prixSysteme = require("./routes/private/prixSysteme");
const prixSystemePublic = require("./routes/public/prixSysteme");
const sauvegardePrixSysteme = require("./routes/private/sauvegardePrixSysteme");
const statutRoutes = require("./routes/public/statut");
const statusPrivateRoutes = require("./routes/private/statut");
const saisonRoutes = require("./routes/public/saison");
const saisonPrivateRoutes = require("./routes/private/saison");
const avisRoutes = require("./routes/public/avis");
const avisPrivateRoutes = require("./routes/private/avis");
const alertNouveauPrivateteRoutes = require("./routes/private/alertNouveaute");
const alertNouveauteRoutes = require("./routes/public/alertNouveaute");
const histoireFleurieRoutes = require("./routes/public/histoireFleurie");
const historiquePrivateRoutes = require("./routes/private/historique");
const missionRoutes = require("./routes/public/mission");
const missionPrivateRoutes = require("./routes/private/mission");
const equipeRoutes = require("./routes/public/equipe");
const equipePrivateRoutes = require("./routes/private/equipe");
const profilEquipePrivateRoutes = require("./routes/private/profilEquipe");
const parcoursProduitRoutes = require("./routes/public/parcoursProduit");
const categorieBlogRoutes = require("./routes/public/categorieBlog");
const blogRoutes = require("./routes/public/blog");
const contactRoutes = require("./routes/public/contact");
const contactPrivateRoutes = require("./routes/private/contact");
const vertsFleurisRoutes = require("./routes/public/vertsFleuris");
const slidePublicRoutes = require("./routes/public/slide");
const slidePrivateRoutes = require("./routes/private/slide");
const videoPublicRoutes = require("./routes/public/video");
const videoPrivateRoutes = require("./routes/private/video");
const disponibliteProduitRoutesPublic = require("./routes/public/disponibliteProduit");
const recetteRoutes = require("./routes/public/recette");
const compositionRecetteRoutes = require("./routes/public/compositionRecette");
const venteDirecte = require("./routes/private/venteDirecte");
const logoPartenairePrivate = require("./routes/private/logo");
const logoPartenairePublic = require("./routes/public/logoPartenaire");

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://127.0.0.1:3000",
      "http://192.168.126.121:3000",
      "http://192.168.1.242:4028",
      "http://localhost:4028",
      " http://192.168.1.242:4028/",
      " http://localhost:4028/" ,
       "http://192.168.1.154:4028/",
        "http://10.191.208.115:4028",
         "http://127.0.0.1:4028",
    ],
    credentials: true,
  })
);
app.use(express.json());

// Configuration de Kkiapay
const k = kkiapay({
  privatekey: process.env.KKIAPAY_PRIVATE_KEY,
  publickey: process.env.KKIAPAY_PUBLIC_KEY,
  secretkey: process.env.KKIAPAY_SECRET_KEY,
  sandbox: true, // false en prod
});

app.post("/api/kkiapay/verify", async (req, res) => {
  const { transactionId } = req.body;
  console.log("Transaction ID:", req.body);
  if (!transactionId) {
    return res.status(400).json({ error: "transactionId manquant" });
  }
  try {
    const tx = await k.verify(transactionId);
    // tx contiendra status (SUCCESS, FAILED, etc.) + montants
    res.json({ tx });
  } catch (err) {
    console.error("Erreur verify:", err);
    res.status(500).json({ error: "Erreur vérification Kkiapay" });
  }
});

app.post("/api/kkiapay/refund", async (req, res) => {
  const { transactionId } = req.body;
  if (!transactionId) {
    return res.status(400).json({ error: "transactionId manquant" });
  }
  try {
    const refundResponse = await k.refund(transactionId); // remboursement
    res.json(refundResponse);
  } catch (err) {
    console.error("Erreur refund:", err);
    res.status(500).json({ error: "Erreur lors du remboursement" });
  }
});

app.use("/auth", authRoutes);
app.use("/partenaires", partenaireRoutes);
app.use("/client_pro", clientProRoutes);
app.use("/client", clientRoutes);
app.use("/commande_pro", commandeProRoutes);
app.use("/livraison_pro", livraisonProRoutes);
app.use("/boutiques", boutiqueRoutes);
app.use("/commandeMedailles", commandeMedaillesRoutes);
app.use("/livraisonVfMedailles", livraisonVfMedaillesRoutes);
app.use("/factureVf", factureVf);
app.use("/bordereauLivraisonVf", bordereauLivraisonVf);
app.use("/categorieProduit", categorieProduit);
app.use("/categorieProduit", categorieProduitPublic);
app.use("/categorie_produit_private", categorieProduitPrivate);
app.use("/produit_private", produitsPrivate);
app.use("/produit_public", produitsPublic);
app.use("/photoProduit", photoProduit);
app.use("/photoProduit", photoProduitPublic);
app.use("/detailCmdeVfMeda", detailCmdeVfMeda);
app.use("/detailLivVfMeda", detailLivVfMeda);
app.use("/rejetBoutique", rejetBoutique);
app.use("/prixSysteme", prixSysteme);
app.use("/prixSysteme", prixSystemePublic);
app.use("/sauvegardePrixSysteme", sauvegardePrixSysteme);
app.use("/statut", statutRoutes);
app.use("/status_private", statusPrivateRoutes);
app.use("/saison", saisonRoutes);
app.use("/saison_private", saisonPrivateRoutes);
app.use("/avis", avisRoutes);
app.use("/avis_private", avisPrivateRoutes);
app.use("/alert_nouveaute_private", alertNouveauPrivateteRoutes);
app.use("/alert_nouveaute", alertNouveauteRoutes);
app.use("/historique", histoireFleurieRoutes);
app.use("/historique", histoireFleurieRoutes);
app.use("/historique_private", historiquePrivateRoutes);
app.use("/mission", missionRoutes);
app.use("/mission_private", missionPrivateRoutes);
app.use("/equipe", equipeRoutes);
app.use("/equipe_private", equipePrivateRoutes);
app.use("/profil_equipe", profilEquipePrivateRoutes);
app.use("/parcours_produit", parcoursProduitRoutes);
app.use("/categorie_blog", categorieBlogRoutes);
app.use("/blog", blogRoutes);
app.use("/contact", contactRoutes);
app.use("/contact_private", contactPrivateRoutes);
app.use("/verts_fleuris", vertsFleurisRoutes);
app.use("/slide_public", slidePublicRoutes);
app.use("/slide_private", slidePrivateRoutes);
app.use("/video_public", videoPublicRoutes);
app.use("/video_private", videoPrivateRoutes);
app.use("/disponiblite_produit", disponibliteProduitRoutesPublic);
app.use("/recette", recetteRoutes);
app.use("/composition_recette", compositionRecetteRoutes);
app.use("/vente_directe", venteDirecte);
app.use("/logo_partenaire", logoPartenairePrivate);
app.use("/logo_partenaire_public", logoPartenairePublic);

// Routes
app.get("/", (req, res) => {
  res.send("Bienvenue boss Jack 🔥");
});

app.get("/file/:filename", (req, res) => {
  // Récupérer le nom de fichier à partir des paramètres de l'URL
  const { filename } = req.params;

  // Chemin relatif vers l'image depuis le dossier "public"
  // const imagePath = `uploads/produits/${filename}`;
  const imagePath = `uploads/produits/${filename}`;

  // Envoyer l'image en tant que réponse
  res.sendFile(imagePath, { root: __dirname }, (err) => {
    if (err) {
      // Gérer les erreurs, par exemple, en renvoyant une image par défaut
      res.status(404).send("Image introuvable");
    }
  });
});
app.get("/file_admin/:filename", (req, res) => {
  // Récupérer le nom de fichier à partir des paramètres de l'URL
  const { filename } = req.params;

  // Chemin relatif vers l'image depuis le dossier "public"
  // const imagePath = `uploads/produits/${filename}`;
  const imagePath = `uploads/${filename}`;

  // Envoyer l'image en tant que réponse
  res.sendFile(imagePath, { root: __dirname }, (err) => {
    if (err) {
      // Gérer les erreurs, par exemple, en renvoyant une image par défaut
      res.status(404).send("Image introuvable");
    }
  });
});

// Connexion DB & lancement serveur
sequelize
  .authenticate()
  .then(() => {
    console.log("✅ Connexion à la base réussie");

    // Synchroniser les tables SEULEMENT si la connexion est OK
    // return sequelize.sync({});
    return sequelize.sync({ alter: true });
    //  return sequelize.sync({ force: true });
  })

  .then(() => {
    console.log("🗂️ Tables synchronisées");
    // Appel du script de seed admin
    seedAdmin(); // ← exécution automatique

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Erreur de connexion :", err);
  });
