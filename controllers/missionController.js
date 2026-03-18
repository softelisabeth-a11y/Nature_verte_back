const { ValidationError, UniqueConstraintError } = require("sequelize");
const { sequelize, Mission } = require("../models");

module.exports = {
  async read(req, res) {
    Mission.findAll({ order: [["createdAt", "DESC"]],limit: 3,})
      .then((mission) => {
        const message = "La liste des missions a bien été récupérée.";
        res.json({ message, data: mission });
      })
      .catch((error) => {
        const message = `La liste des mission n'a pu etre recupérée.Réessayez dans quelques instant`;
        res.status(500).json({ message, data: error });
      });
  },
   async create(req, res) {
  try {
    const { titre, desc } = req.body;
    let photoPath = null;

    if (req.files && req.files.length > 0) {
      photoPath = req.files[0].filename;
    }

    const mission = await HistoireFleurie.create({
      titre,
      desc,
      photo: photoPath
    });

    res.status(201).json({
      message: "Mission créé avec succès",
      mission
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Erreur lors de la création du mission",
      error: error.message
    });
  }
},

  
   async update(req, res) {
  try {
    const missionUp = await Mission.findByPk(req.params.id);

    if (!missionUp) {
      return res.status(404).json({ message: "Mission introuvable." });
    }
    const { titre, desc } = req.body;

    if (req.files && req.files.length > 0) {
      // S’il y a une nouvelle photo, on la remplace
      await missionUp.update({
        titre,
        desc,
        photo: req.files[0].filename
      });
    } else {
      // Sinon, on met juste à jour les champs texte
      await missionUp.update({
        titre,
        desc
      });
    }

    res.json({
      message: "Mission mis à jour avec succès.",
      historique: missionUp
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
    const mission = await HistoireFleurie.findByPk(req.params.id);
    if (!mission) return res.status(404).json({ message: "Mission non trouvée." });

    await mission.destroy();
    res.json({ message: "Mission supprimé avec succès." });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression." });
  }
} 

 
};
