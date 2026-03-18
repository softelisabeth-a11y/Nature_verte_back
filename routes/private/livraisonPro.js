const express = require("express");
const router = express.Router();
// const auth = require('../middlewares/authMiddleware');
const controllerLivraisonPro = require("../../controllers/livraisonProController");

router.post("/api/", controllerLivraisonPro.create);
router.get("/api/:id_livraison_pro", controllerLivraisonPro.readOne);
router.get(
  "/api/:id_client_pro/:id_commande_pro",
  controllerLivraisonPro.recupererLivraisonClientParCommande
);

module.exports = router;
