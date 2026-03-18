const { sequelize } = require("../models");
const { ValidationError, UniqueConstraintError } = require("sequelize");
const { Op } = require("sequelize");
const DetailComPro = require("../models/DetailComPro")(
  sequelize,
  require("sequelize").DataTypes
);
const Produit1 = require("../models/Produit1")(
  sequelize,
  require("sequelize").DataTypes
);
const CommandePro = require("../models/CommandePro")(
  sequelize,
  require("sequelize").DataTypes
);

module.exports = {
  // Créer une commande
  async create(req, res) {
    try {
      const commande = await CommandePro.create({
        date: req.body.date,
        statut: req.body.statut,
        id_client_pro: req.body.id_client_pro,
      });

      const produits = req.body.produit;

      if (!Array.isArray(produits) || produits.length === 0) {
        return res
          .status(400)
          .json({ message: "Aucun produit fourni pour la commande." });
      }

      for (const produit of produits) {
        await DetailComPro.create({
          id_commande_pro: commande.id_commande_pro,
          id_produit: produit.id_produit,
          quantite: produit.quantite,
        });
      }

      const message = `Commande enregistrée avec succès.`;
      return res.status(201).json({ message });
    } catch (error) {
      if (
        error instanceof ValidationError ||
        error instanceof UniqueConstraintError
      ) {
        return res.status(400).json({ message: error.message, data: error });
      }

      const message = "Une erreur est survenue, veuillez réessayer plus tard.";
      return res.status(500).json({ message, data: error });
    }
  },

  //recuperer une commande
  async readOne(req, res) {
    try {
      const idCommande = req.params.id_commande_pro;

      const commande = await CommandePro.findOne({
        where: { id_commande_pro: idCommande },
        include: [
          {
            model: Produit1,
            through: {
              model: DetailComPro,
              attributes: ["quantite"],
            },
            attributes: ["id_produit", "nom"],
          },
        ],
      });

      if (!commande) {
        return res.status(404).json({ message: "Commande introuvable." });
      }

      return res.status(200).json(commande);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ message: "Erreur lors de la récupération de la commande." });
    }
  },

  //recuperer les commande d'un client
  async recupererCommandeClient(req, res) {
    try {
      const idClient = req.params.id_client_pro;

      const commandes = await CommandePro.findAll({
        where: { id_client_pro: idClient },
        include: [
          {
            model: Produit1,
            through: {
              model: DetailComPro,
              attributes: ["quantite"],
            },
            attributes: ["id_produit", "nom"],
          },
        ],
        order: [["date", "DESC"]],
      });

      if (commandes.length === 0) {
        return res
          .status(404)
          .json({ message: "Aucune commande trouvée pour ce client." });
      }

      return res.status(200).json(commandes);
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        message: "Erreur lors de la récupération des commandes du client.",
      });
    }
  },

  //recuperer commande par :client,date,date_debut,date_fin
  async recuperationMultiple(req, res) {
    const { id_client_pro, date, date_debut, date_fin } = req.query;

    const whereClause = {};

    // Filtrer par client
    if (id_client_pro) whereClause.id_client_pro = id_client_pro;

    // Filtrer par date exacte
    if (date) {
      whereClause.date = date;
    }

    // Filtrer par intervalle de dates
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
      const commandes = await CommandePro.findAll({
        where: whereClause,
        include: [
          {
            model: Produit1,
            through: {
              model: DetailComPro,
              attributes: ["quantite"],
            },
            attributes: ["id_produit", "nom"],
          },
          {
            model: ClientPro,
            attributes: ["id_client_pro", "nom", "contact"],
          },
        ],
        order: [["date", "DESC"]],
      });

      if (commandes.length === 0) {
        return res.status(404).json({ message: "Aucune commande trouvée." });
      }

      return res.status(200).json(commandes);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({
          message: "Erreur lors de la récupération des commandes.",
          error,
        });
    }
  },
};
