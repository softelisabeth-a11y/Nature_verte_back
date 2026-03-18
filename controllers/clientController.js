const { ValidationError, UniqueConstraintError } = require("sequelize");
const bcrypt = require("bcryptjs");
const { Op } = require("sequelize");
const {
  sequelize,
  Client,
  Produit,
  VenteDirecte,
  DetailVente,
  PrixSysteme,
  PhotoProduit
} = require("../models");

module.exports = {
  async createClient(req, res) {
    const { nom, email, password, contact } = req.body;
    const hash = await bcrypt.hash(password, 10);
    Client.create({ nom, email, password: hash, contact })
      .then((client) => {
        const message = `Votre inscription à été effective.`;
        res.json({ message, data: client });
      })
      .catch((error) => {
        if (error instanceof ValidationError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        if (error instanceof UniqueConstraintError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        const message = "Veillez réessayé dans quelques instant";
        res.status(500).json({ message, data: error });
      });
  },
  // Authentification client
  async authenticateClient(req, res) {
    try {
      const { email, password } = req.body;
      const client = await Client.findOne({ where: { email } });
      if (!client)
        return res.status(401).json({ message: "Le client n'existe pas." });

      const isValid = await bcrypt.compare(password, client.password);
      if (!isValid)
        return res
          .status(401)
          .json({ message: "email ou mot de passe incorrect." });

      res
        .status(200)
        .json({ message: "Authentification réussie.", data: client });
    } catch (err) {
      const message = "Veillez réessayé dans quelques instant";
      res.status(500).json({ message, data: err });
    }
  },
  // Lister de tous les clients
  async listClient(req, res) {
    if (req.query.nom) {
      const nom = req.query.nom;
      const limit = parseInt(req.query.limit) || 5;

      if (nom.length < 1) {
        const message = `Le terme de recherche doit contenir au moins 2 caractères.`;
        return res.status(400).json({ message });
      }
      return Client.findAndCountAll({
        where: {
          nom: {
            [Op.like]: `%${nom}%`,
          },
        },
        order: ["nom"],
        limit: limit,
      }).then(({ count, rows }) => {
        const message = `Il y a ${count}  client(s) qui correspond(ent) au terme de recherche ${nom}.`;
        res.json({ message, data: rows });
      });
    } else {
      Client.findAll({ order: ["nom"] })
        .then((client) => {
          const message = "La liste des clients a bien été récupérée.";
          res.json({ message, data: client });
        })
        .catch((error) => {
          const message = `La liste des clients n'a pu etre recupérée.Réessayez dans quelques instant`;
          res.status(500).json({ message, data: error });
        });
    }
  },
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

  async createVenteClient(req, res) {
    try {
      const produits = req.body.produit;
        
      if (!Array.isArray(produits) || produits.length === 0) {
        return res
          .status(400)
          .json({ message: "Aucun produit fourni pour la commande." });
      }

      const commande = await VenteDirecte.create({
        montant_total: req.body.montant_total,
        date: new Date(),
        id_status_vente: 1,
        id_client: req.body.id_client,
      });

      for (const produit of produits) {
        await DetailVente.create({
          id_vente: commande.id_vente,
          id_produit: produit.id_produit,
          quantite: produit.cartQuantity,
        });
      }

      return res.status(201).json({
        message: "Commande enregistrée avec succès.",
        commande,
      });
    } catch (error) {
      if (
        error instanceof ValidationError ||
        error instanceof UniqueConstraintError
      ) {
        return res.status(400).json({
          message: error.message,
          data: error.errors?.map((e) => e.message),
        });
      }

      return res.status(500).json({
        message: "Une erreur est survenue, veuillez réessayer plus tard.",
        data: error,
      });
    }
  },
  // Modifier un client professionnel
  async updateClient(req, res) {
    const id = req.params.id;
    Client.update(req.body, {
      where: { id_client: id },
    })
      .then((_) => {
        return Client.findByPk(id).then((client) => {
          if (client === null) {
            const message =
              "Le client demandé n'existe pas.Réessayez avec un autre identifiant.";
            return res.status(404).json({ message });
          }

          const message = `Le client ${client.nom} a bien été modifié.`;
          res.json({ message, data: client });
        });
      })
      .catch((error) => {
        if (error instanceof ValidationError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        if (error instanceof UniqueConstraintError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        const message =
          "Le client n'a pas pu etre modifié.Réessayez dans quelques instant";
        res.status(500).json({ message, data: error });
      });
  },
};
