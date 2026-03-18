const { ValidationError, UniqueConstraintError } = require("sequelize");

const {
 ProfilEquipe,
} = require("../models");

module.exports = {
 
  async read(req, res) {
  
    ProfilEquipe.findAll()
      .then((profilEquipe) => {
        const message = "La liste du profil a bien été récupérée.";
        res.json({ message, data: profilEquipe });
      })
      .catch((error) => {
        const message = `La liste n'a pu etre recupérée.Réessayez dans quelques instant`;
        res.status(500).json({ message, data: error });
      });
  },

   async update(req, res) {
  try {
    const profil = await ProfilEquipe.findByPk(req.params.id);

    if (!profil) {
      return res.status(404).json({ message: "profil introuvable." });
    }

    if (req.files && req.files.length > 0) {
      // S’il y a une nouvelle photo, on la remplace
      await profil.update({
        image: req.files[0].filename
      });
    } 

    res.json({
      message: "Image de profil mis à jour avec succès.",
      profil: profil
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Erreur lors de la mise à jour du profil.",
      error: error.message
    });
  }
},

};
