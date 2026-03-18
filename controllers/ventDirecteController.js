const { ValidationError, UniqueConstraintError, where } = require("sequelize");
const bcrypt = require("bcryptjs");
const { Op } = require("sequelize");
const {
  sequelize,
  Client,
  Produit,
  VenteDirecte,
  DetailVente,
  PrixSysteme,
  PhotoProduit,
  StatusVenteDirecte
} = require("../models");

module.exports = {
  

  async recuperationMultipleVente(req, res) {
    const { id_client, date, date_debut, date_fin } = req.query;

    const whereClause = {};

    if (id_client) whereClause.id_client = id_client;

    if (date) {
      whereClause.date = date;
    }

    if (date_debut && date_fin) {
      whereClause.date = {
        [Op.between]: [date_debut, date_fin],
      };
    } else if (date_debut) {
      whereClause.date = {
        [Op.gte]: date_debut,
      };
    } else if (date_fin) {
      whereClause.date = {
        [Op.lte]: date_fin,
      };
    }

    try {
      const commandes = await VenteDirecte.findAll({
        where: whereClause,
        include: [
          {
            model: Produit,
            through: {
              model: DetailVente,
              attributes: ["quantite"],
            },
            attributes: ["id_produit", "lib_produit"],
            include: [
              { model: PrixSysteme, attributes: ["prix"] },
              { model: PhotoProduit },
            ],
          },
          {
            model: Client,
            attributes: ["id_client", "nom", "contact"],
          },
        ],
        order: [["date", "DESC"]],
      });

      if (commandes.length === 0) {
        return res.status(201).json({ message: "Aucune commande trouvée." });
      }

      return res.status(200).json(commandes);
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        message: "Erreur lors de la récupération des commandes.",
        error,
      });
    }
  },

 async readVenteDirecte(req, res) {
    VenteDirecte.findAll({     
      include: [
          {
            model: Produit,
            through: {
              model: DetailVente,
              attributes: ["id_detail_vente","quantite", "quantite_livre"],
            },
            attributes: ["id_produit", "lib_produit"],
            include: [
              { model: PrixSysteme, attributes: ["prix"] },
              { model: PhotoProduit },
            ],
          },
          {
            model: Client,
            attributes: ["id_client", "nom", "contact"],
          },
          {
            model: StatusVenteDirecte,
          },
        ],order: [["id_vente", "ASC"]]})
      .then((venteDirecte) => {
        const message = "La liste des ventes a bien été récupérée.";
        res.json({ message, data: venteDirecte });
      })
      .catch((error) => {
        const message = `La liste des ventes n'a pu etre recupérée.Réessayez dans quelques instant`;
        res.status(500).json({ message, data: error });
      });
  },
    async updateReceptionnerBoucler(req, res) {
      try {
       
        const vente_directe = await VenteDirecte.findByPk(req.params.id);
        if (!vente_directe) return res.status(404).json({ message: "la vente est introuvable." });
 
        await vente_directe.update(req.body);
        res.json(vente_directe);
      } catch (err) {
        if (err.name === 'SequelizeValidationError') {
          return res.status(400).json({ erreurs: err.errors.map(e => e.message) });
        }
        res.status(500).json({ message: "Erreur lors de la mise à jour." });
      }
    },
 async updateQuantiteLivree(req, res) {
  try {
    const quantite_livre_tab = req.body.quantite_livre;
    // Vérification du format du corps de requête
    if (!Array.isArray(quantite_livre_tab) || quantite_livre_tab.length === 0) {
      return res.status(400).json({
        message: "Aucune quantité de livraison fournie pour la commande.",
      });
    }

    // Boucle sur chaque ligne pour mise à jour
    for (const item of quantite_livre_tab) {
      if (!item.id_detail_vente || !item.id_vente) {
        console.warn("⚠️ Ligne ignorée : données manquantes", item);
        continue; // on saute si des données sont incomplètes
      }

      await DetailVente.update(
        { quantite_livre: item.quantite_livre },
        {
          where: {
            id_detail_vente: item.id_detail_vente,
            id_vente: item.id_vente,
          },
        }
      );
    }

    // Met à jour le statut de la vente à "3" (par ex. livrée / bouclée)
    await VenteDirecte.update(
      { id_status_vente: 3 },
      { where: { id_vente: quantite_livre_tab[0].id_vente } }
    );

    res.json({ message: "✅ Quantités livrées mises à jour avec succès." });
  } catch (err) {
    console.error("❌ Erreur lors de la mise à jour :", err);

    if (err.name === "SequelizeValidationError") {
      return res
        .status(400)
        .json({ erreurs: err.errors.map((e) => e.message) });
    }

    res
      .status(500)
      .json({ message: "Erreur serveur lors de la mise à jour des quantités." });
  }
}


  

};
