const { ValidationError, UniqueConstraintError } = require("sequelize");
const { Slide } = require("../models");

module.exports = {
  async read_slide_index(req, res) {
    Slide.findAll({ 
      where : page == "index",
      order: [["createdAt", "DESC"]]
    })
      .then((slide) => {
        const message = "La liste des slides a bien été récupérée.";
        res.json({ message, data: slide });
      })
      .catch((error) => {
        const message = `La liste des slides n'a pu etre recupérée.Réessayez dans quelques instant`;
        res.status(500).json({ message, data: error });
      });
  },
  async read_slide_boutique(req, res) {
    Slide.findAll({ 
      where : page == "boutique",
      order: [["createdAt", "DESC"]]
    })
      .then((slide) => {
        const message = "La liste des slides a bien été récupérée.";
        res.json({ message, data: slide });
      })
      .catch((error) => {
        const message = `La liste des slides n'a pu etre recupérée.Réessayez dans quelques instant`;
        res.status(500).json({ message, data: error });
      });
  },
  async read_private(req, res) {
    Slide.findAll({ order: [["createdAt", "DESC"]]})
      .then((slide) => {
        const message = "La liste des slides  a bien été récupérée.";
        res.json({ message, data: slide });
      })
      .catch((error) => {
        const message = `La liste des slides n'a pu etre recupérée.Réessayez dans quelques instant`;
        res.status(500).json({ message, data: error });
      });
  },
   async create(req, res) {
  try {
    const { page } = req.body;
    let photoPath = null;

    if (req.files && req.files.length > 0) {
      photoPath = req.files[0].filename;
    }

    const mission = await Slide.create({
      page,
      image: photoPath
    });

    res.status(201).json({
      message: "Slide créé avec succès",
      mission
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Erreur lors de la création du slide",
      error: error.message
    });
  }
},

  
   async update(req, res) {
  try {
    const slide = await Slide.findByPk(req.params.id);

    if (!slide) {
      return res.status(404).json({ message: "Slides introuvable." });
    }
    const { page } = req.body;

    if (req.files && req.files.length > 0) {
      // S’il y a une nouvelle photo, on la remplace
      await slide.update({
        page,
        photo: req.files[0].filename
      });
    } else {
      // Sinon, on met juste à jour les champs texte
      await slide.update({
        page
      });
    }

    res.json({
      message: "Mission mis à jour avec succès.",
      slide,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Erreur lors de la mise à jour du slide.",
      error: error.message
    });
  }
},

  async delete (req, res) {
  try {
    const slide = await Slide.findByPk(req.params.id);
    if (!slide) return res.status(404).json({ message: "Slide non trouvée." });

    await slide.destroy();
    res.json({ message: "Slide supprimé avec succès." });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression." });
  }
} 

 
};
