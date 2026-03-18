const { ValidationError, UniqueConstraintError, where } = require("sequelize");
const bcrypt = require("bcryptjs");
const { Op } = require("sequelize");
const { sequelize, Avis } = require("../models");

module.exports = {
  async create(req, res) {
    console.log('req.body', req.body);
    const { nom, prenom, adresse, desc, tel } = req.body;
    Avis.create({ nom, prenom, adresse, desc, tel })
      .then((avis) => {
        const message = `Avis crée avec succès.`;
        res.json({ message, data: avis });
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

  async read_avis_valide(req, res) {
    // Avis.findAll({ order: [["createdAt", "DESC"]],limit: 3,})
    Avis.findAll({ 
      where : {etat : 1},
      order: [["createdAt", "DESC"]]
    })
      .then((avis) => {
        const message = "La liste des avis a bien été récupérée.";
        res.json({ message, data: avis });
      })
      .catch((error) => {
        const message = `La liste des avis n'a pu etre recupérée.Réessayez dans quelques instant`;
        res.status(500).json({ message, data: error });
      });
  },
  async read_private(req, res) {
    // Avis.findAll({ order: [["createdAt", "DESC"]],limit: 3,})
    Avis.findAll({ order: [["createdAt", "DESC"]]})
      .then((avis) => {
        const message = "La liste des avis a bien été récupérée.";
        res.json({ message, data: avis });
      })
      .catch((error) => {
        const message = `La liste des avis n'a pu etre recupérée.Réessayez dans quelques instant`;
        res.status(500).json({ message, data: error });
      });
  },

  async update(req, res) {
    const id = req.params.id;
    Avis.update(req.body, {
      where: { id_avis: id },
    })
      .then((_) => {
        return Avis.findByPk(id).then((avis) => {
          if (avis === null) {
            const message =
              "L'avis demandé n'existe pas.Réessayez avec un autre identifiant.";
            return res.status(404).json({ message });
          }

          const message = `L'avis ${avis.nom} a bien été modifié.`;
          res.json({ message, data: avis });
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
          "L'avis n'a pas pu etre modifié.Réessayez dans quelques instant";
        res.status(500).json({ message, data: error });
      });
  },
   async delete (req, res) {
  try {
    const avis = await Avis.findByPk(req.params.id);
    if (!avis) return res.status(404).json({ message: "Mission non trouvée." });

    await avis.destroy();
    res.json({ message: "Avis supprimé avec succès." });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression." });
  }
} 
};
