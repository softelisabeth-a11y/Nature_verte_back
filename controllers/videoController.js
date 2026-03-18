const { ValidationError, UniqueConstraintError } = require("sequelize");
const { Video } = require("../models");

module.exports = {
  async read_video_index(req, res) {
    Video.findAll({ 
      where : page == "index",
      order: [["createdAt", "DESC"]]
    })
      .then((video) => {
        const message = "La liste des vidéos a bien été récupérée.";
        res.json({ message, data: video });
      })
      .catch((error) => {
        const message = `La liste des slides n'a pu etre recupérée.Réessayez dans quelques instant`;
        res.status(500).json({ message, data: error });
      });
  },
  async read_video_boutique(req, res) {
    Video.findAll({ 
      where : page == "boutique",
      order: [["createdAt", "DESC"]]
    })
      .then((videos) => {
        const message = "La liste des vidéos a bien été récupérée.";
        res.json({ message, data: videos });
      })
      .catch((error) => {
        const message = `La liste des vidéos n'a pu etre recupérée.Réessayez dans quelques instant`;
        res.status(500).json({ message, data: error });
      });
  },
  async read_private(req, res) {
    Video.findAll({ order: [["createdAt", "DESC"]]})
      .then((video) => {
        const message = "La liste des vidéos  a bien été récupérée.";
        res.json({ message, data: video });
      })
      .catch((error) => {
        const message = `La liste des vidéos n'a pu etre recupérée.Réessayez dans quelques instant`;
        res.status(500).json({ message, data: error });
      });
  },
   async create(req, res) {
  try {
    const { page } = req.body;
    let videoPath = null;

    if (req.files && req.files.length > 0) {
      videoPath = req.files[0].filename;
    }

    const video = await Video.create({
      page,
      video: videoPath
    });

    res.status(201).json({
      message: "Video créé avec succès",
      video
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
    const video = await Video.findByPk(req.params.id);

    if (!video) {
      return res.status(404).json({ message: "Vidéo introuvable." });
    }
    const { page } = req.body;

    if (req.files && req.files.length > 0) {
      // S’il y a une nouvelle photo, on la remplace
      await video.update({
        page,
        video: req.files[0].filename
      });
    } else {
      // Sinon, on met juste à jour les champs texte
      await video.update({
        page
      });
    }

    res.json({
      message: "Vidéo mis à jour avec succès.",
      video,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Erreur lors de la mise à jour du vidéo.",
      error: error.message
    });
  }
},

  async delete (req, res) {
  try {
    const video = await Video.findByPk(req.params.id);
    if (!video) return res.status(404).json({ message: "Vidéo non trouvée." });

    await video.destroy();
    res.json({ message: "Video supprimé avec succès." });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression." });
  }
} 

 
};
