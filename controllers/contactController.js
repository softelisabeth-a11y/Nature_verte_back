const { ValidationError, UniqueConstraintError } = require("sequelize");
const {Contact } = require("../models");

module.exports = {
  async create(req, res) {
   
    const { nom, prenom, email, tel, sujet  } = req.body;
    console.log('req.body', req.body);
    Contact.create({ nom, prenom, tel, email, sujet })
      .then((contact) => {
        const message = `Message crée avec succèss.`;
        res.json({ message, data: contact });
      })
      .catch((error) => {
        if (error instanceof ValidationError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        if (error instanceof UniqueConstraintError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        const message = "Veuillez réessayé dans quelques instant";
        res.status(500).json({ message, data: error });
      });
  },
  async read(req, res) {
    Contact.findAll({ order: [["createdAt", "DESC"]]})
      .then((contact) => {
        const message = "La liste des contacts a bien été récupérée.";
        res.json({ message, data: contact });
      })
      .catch((error) => {
        const message = `La liste des contacts n'a pu etre recupérée.Réessayez dans quelques instant`;
        res.status(500).json({ message, data: error });
      });
  },

  async update(req, res) {
    const id = req.params.id;
    console.log("req.params.id", req.params.id)
    console.log("req.body", req.body)
    Contact.update(req.body, {
      where: { id_contact: id },
    })
      .then((_) => {
        return Contact.findByPk(id).then((contact) => {
          if (contact === null) {
            const message =
              "Le mail demandé n'existe pas.Réessayez avec un autre identifiant.";
            return res.status(404).json({ message });
          }

          const message = `Le ${contact.nom} a bien été modifié.`;
          res.json({ message, data: contact });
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
          "Le mail n'a pas pu etre modifié.Réessayez dans quelques instant";
        res.status(500).json({ message, data: error });
      });
  },

 
};
