const { ValidationError, UniqueConstraintError } = require("sequelize");

const {
  sequelize,
  ParcoursProduit,
} = require("../models");

module.exports = {
 
  async read(req, res) {
    if (req.query.titre) {
      const titre = req.query.titre;
      const limit = parseInt(req.query.limit) || 5;

      if (titre.length < 1) {
        const message = `Le terme de recherche doit contenir au moins 2 caractères.`;
        return res.status(400).json({ message });
      }
      return ParcoursProduit.findAndCountAll({
        where: {
          titre: {
            [Op.like]: `%${titre}%`,
          },
        },
        order: [["titre", "Asc"]],
        limit: limit,
      }).then(({ count, rows }) => {
        const message = `Il y a ${count}  etape(s) qui correspond(ent) au terme de recherche ${titre}.`;
        res.json({ message, data: rows });
      });
    } else {
      ParcoursProduit.findAll({ order: ["titre"] })
        .then((etape) => {
          const message = "La liste des etapes a bien été récupérée.";
          res.json({ message, data: etape });
        })
        .catch((error) => {
          const message = `La liste des etapes n'a pu etre recupérée.Réessayez dans quelques instant`;
          res.status(500).json({ message, data: error });
        });
    }
  },
  
};
