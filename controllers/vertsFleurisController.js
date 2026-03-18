const { validationResult } = require('express-validator');
const {VertsFleuris } = require("../models");

module.exports = {
  async read(req, res) {
    VertsFleuris.findAll()
      .then((vert_fleurie) => {
        const message = "Les informations ont été récupérées.";
        res.json({ message, data: vert_fleurie });
      })
      .catch((error) => {
        const message = `Erreur subvenue lors de la recuperation des informations.Réessayez dans quelques instant`;
        res.status(500).json({ message, data: error });
      });
  },

 
};
