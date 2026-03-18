const { ValidationError, UniqueConstraintError } = require("sequelize");

const {
  sequelize,
  HistoireFleurie,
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
      return HistoireFleurie.findAndCountAll({
        where: {
          titre: {
            [Op.like]: `%${titre}%`,
          },
        },
        order: [["id_histoire", "Asc"]],
        limit: limit,
      }).then(({ count, rows }) => {
        const message = `Il y a ${count}  histoire(s) qui correspond(ent) au terme de recherche ${titre}.`;
        res.json({ message, data: rows });
      });
    } else {
      HistoireFleurie.findAll({ order: ["id_histoire"] })
        .then((histoire) => {
          const message = "La liste des histoires a bien été récupérée.";
          res.json({ message, data: histoire });
        })
        .catch((error) => {
          const message = `La liste des histoires n'a pu etre recupérée.Réessayez dans quelques instant`;
          res.status(500).json({ message, data: error });
        });
    }
  },

 async create(req, res) {
  try {
    const { titre, date, desc } = req.body;
    let photoPath = null;

    if (req.files && req.files.length > 0) {
      photoPath = req.files[0].filename;
    }

    const historique = await HistoireFleurie.create({
      titre,
      date,
      desc,
      photo: photoPath
    });

    res.status(201).json({
      message: "Historique créé avec succès",
      historique
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Erreur lors de la création de l'historique",
      error: error.message
    });
  }
},

  
   async update(req, res) {
  try {
    const historiqueUp = await HistoireFleurie.findByPk(req.params.id);

    if (!historiqueUp) {
      return res.status(404).json({ message: "Histoire introuvable." });
    }
    const { titre, date, desc } = req.body;

    if (req.files && req.files.length > 0) {
      // S’il y a une nouvelle photo, on la remplace
      await historiqueUp.update({
        titre,
        date,
        desc,
        photo: req.files[0].path
      });
    } else {
      // Sinon, on met juste à jour les champs texte
      await historiqueUp.update({
        titre,
        date,
        desc
      });
    }

    res.json({
      message: "Historique mis à jour avec succès.",
      historique: historiqueUp
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Erreur lors de la mise à jour de l'historique.",
      error: error.message
    });
  }
},

  async delete (req, res) {
  try {
    const histoire = await HistoireFleurie.findByPk(req.params.id);
    if (!histoire) return res.status(404).json({ message: "Historique non trouvée." });

    await histoire.destroy();
    res.json({ message: "Historique supprimé avec succès." });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression." });
  }
} 
};
