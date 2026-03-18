// controllers/photoProduitController.js
const { PhotoProduit } = require('../models');
const fs = require('fs');

module.exports= {
  async read (req, res) {
  try {

    const  id_produit  = req.params.id;
    const photos = await PhotoProduit.findAll({ where: { id_produit } });

    if (photos.length === 0) {
      return res.status(404).json({ message: "Aucune photo trouvée pour ce produit." });
    }

    res.json(photos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération des photos." });
  }
},

 async supprimer (req, res) {
  try {
    const photo = await PhotoProduit.findByPk(req.params.id);
    if (!photo) return res.status(404).json({ message: "Photo introuvable." });

    // Supprimer le fichier du disque si tu stockes physiquement
    if (fs.existsSync(photo.chemin)) {
      fs.unlinkSync(photo.chemin);
    }

    await photo.destroy();

    res.json({ message: "Photo supprimée avec succès." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la suppression de la photo." });
  }
}
}