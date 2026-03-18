const { sequelize } = require("../models");
const { ValidationError, UniqueConstraintError } = require("sequelize");
const { Op } = require("sequelize");
const LivraisonPro = require("../models/LivraisonPro")(
  sequelize,
  require("sequelize").DataTypes
);
const DetailLivPro = require("../models/DetailLivPro")(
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
  // Créer une livraison
  async create(req, res) {
    try {
      const livraison = await LivraisonPro.create({
        date: req.body.date,
        id_commande_pro: req.body.id_commande_pro,
      });

      const produits = req.body.produit;

      if (!Array.isArray(produits) || produits.length === 0) {
        return res
          .status(400)
          .json({ message: "Aucun produit fourni pour la livraison." });
      }

      for (const produit of produits) {
        await DetailLivPro.create({
          id_livraison_pro: livraison.id_livraison_pro,
          id_produit: produit.id_produit,
          quantite: produit.quantite,
        });
      }

      const message = `Livraison enregistrée avec succès.`;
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

  //recuperer une livraison
  async readOne(req, res) {
    try {
      const idLivraison = req.params.id_livraison_pro;

      const livraison = await LivraisonPro.findOne({
        where: { id_livraison_pro: idLivraison },
        include: [
          {
            model: Produit1,
            through: {
              model: DetailLivPro,
              attributes: ["quantite"],
            },
            attributes: ["id_produit", "nom"],
          },
        ],
      });

      if (!livraison) {
        return res.status(404).json({ message: "Livraison introuvable." });
      }

      return res.status(200).json(livraison);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ message: "Erreur lors de la récupération de la livraison." });
    }
  },

  //recuperer les livraison d'un client pour une commande donnee
  async recupererLivraisonClientParCommande(req, res) {
    try {
      const { id_client_pro, id_commande_pro } = req.params;

      const livraisons = await LivraisonPro.findAll({
        include: [
          {
            model: CommandePro,
            where: {
              id_commande_pro: id_commande_pro,
              id_client_pro: id_client_pro,
            },
            include: [
              {
                model: ClientPro,
                attributes: ["nom", "contact"],
              },
            ],
          },
          {
            model: Produit1,
            through: {
              model: DetailComPro,
              attributes: ["quantite"],
            },
          },
        ],
        order: [["date", "DESC"]],
      });

      if (livraisons.length === 0) {
        return res
          .status(404)
          .json({ message: "Aucune livraison trouvée pour ce client." });
      }

      return res.status(200).json(livraisons);
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        message: "Erreur lors de la récupération des commandes du client.",
      });
    }
  },
};
