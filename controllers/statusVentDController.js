const {StatusVenteDirecte } = require("../models");

module.exports = {
  async read(req, res) {
    StatusVenteDirecte.findAll({ order: [["id_status_vente", "ASC"]]})
      .then((categorie) => {
        const message = "La liste des status a bien été récupérée.";
        res.json({ message, data: categorie });
      })
      .catch((error) => {
        const message = `La liste des status n'a pu etre recupérée.Réessayez dans quelques instant`;
        res.status(500).json({ message, data: error });
      });
  },

};

