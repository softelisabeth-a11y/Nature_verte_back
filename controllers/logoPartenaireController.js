const { ValidationError, UniqueConstraintError, where } = require("sequelize");
const { LogoPartenaire } = require("../models");

module.exports = {
 
  async read_logo_valide(req, res) {
    LogoPartenaire.findAll({ 
      where : etat == 1,
      order: [["createdAt", "DESC"]]
    })
      .then((logoPartenaire) => {
        const message = "La liste des logo a bien été récupérée.";
        res.json({ message, data: logoPartenaire });
      })
      .catch((error) => {
        const message = `La liste des logo n'a pu etre recupérée.Réessayez dans quelques instant`;
        res.status(500).json({ message, data: error });
      });
  },
  async read_private(req, res) {
    LogoPartenaire.findAll({ order: [["createdAt", "DESC"]]})
      .then((logoPartenaire) => {
        const message = "La liste des logos partenaires a bien été récupérée.";
        res.json({ message, data: logoPartenaire });
      })
      .catch((error) => {
        const message = `La liste des logos n'a pu etre recupérée.Réessayez dans quelques instant`;
        res.status(500).json({ message, data: error });
      });
  },

   async create(req, res) {
  try {
        
    const { libelle } = req.body;

    let photoPath = null;

    if (req.files && req.files.length > 0) {
      photoPath = req.files[0].filename;
    }

    const logo = await LogoPartenaire.create({
      libelle,
      image: photoPath
    });

    res.status(201).json({
      message: "Logo partenaire créé avec succès",
      logo
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Erreur lors de la création du partenaire",
      error: error.message
    });
  }
},


    async update(req, res) {
  try {
    const logoPartenaire = await LogoPartenaire.findByPk(req.params.id);
 
    if (!logoPartenaire) {
      return res.status(404).json({ message: "Partenaire introuvable." });
    }
  
    const {libelle, etat } = req.body;

    if (req.files && req.files.length > 0) {
      // S’il y a une nouvelle photo, on la remplace
      await logoPartenaire.update({
        libelle,
        etat,
        image: req.files[0].filename
      });
    } else {
      // Sinon, on met juste à jour les champs texte
      await logoPartenaire.update({
        libelle,
        etat
      });
    }

    res.json({
      message: "Logo partenaire mis à jour avec succès.",
      logo: logoPartenaire
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Erreur lors de la mise à jour du logo partenaire.",
      error: error.message
    });
  }
},
   async delete (req, res) {
  try {
    const logo = await LogoPartenaire.findByPk(req.params.id);
    if (!logo) return res.status(404).json({ message: "Logo non trouvée." });

    await logo.destroy();
    res.json({ message: "Logo supprimé avec succès." });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression." });
  }
} 
};
