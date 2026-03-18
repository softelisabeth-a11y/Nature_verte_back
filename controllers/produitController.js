// controllers/produitController.js
const {
  Produit,
  PhotoProduit,
  PrixSysteme,
  Saison,
  Statut,
  CategorieProduit,
  DisponibiliteProduit,
  CompositionRecette,
  DetailSaisonniere,
  DetailVente,
  DetailCmdeVfMeda
  
} = require("../models");
const { validationResult } = require("express-validator");
const { Op } = require("sequelize");

module.exports = {
  async create(req, res) {
    try {
     
      const errors = validationResult(req);
      if (!errors.isEmpty())
        return res
          .status(400)
          .json({ erreurs: errors.array().map((e) => e.msg) });

      const { lib_produit, origine, quantite_grammage, unite_vente, desc, id_cat } = req.body;
      const produit = await Produit.create({ lib_produit, origine, quantite_grammage, unite_vente, desc, id_cat });


      if (req.files && req.files.length > 0) {
        const photos = req.files.map((file) => ({
          chemin: req.files[0].filename,
          id_produit: produit.id_produit,
        }));
        await PhotoProduit.bulkCreate(photos);
      }

      res.status(201).json({ message: "Produit créé avec succès", produit });
    } catch (error) {
      console.error(error);
      res
        .status(500)
        .json({ message: "Erreur lors de la création du produit" });
    }
  },

  async update(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty())
        return res
          .status(400)
          .json({ erreurs: errors.array().map((e) => e.msg) });

      const produit = await Produit.findByPk(req.params.id);
      if (!produit)
        return res.status(404).json({ message: "Produit introuvable." });
 console.log("req", req.body, req.files);
      const { lib_produit, origine, quantite_grammage, unite_vente, desc, id_cat } = req.body;
      await produit.update({ lib_produit, origine, quantite_grammage, unite_vente, desc, id_cat });

      // S’il y a de nouvelles photos à ajouter
      if (req.files && req.files.length > 0) {
        const nouvellesPhotos = req.files.map((file) => ({
          chemin:req.files[0].filename,
          id_produit: produit.id_produit,
        }));
        await PhotoProduit.bulkCreate(nouvellesPhotos);
      }

      res.json({ message: "Produit mis à jour avec succès.", produit });
    } catch (error) {
      console.error(error);
      res
        .status(500)
        .json({ message: "Erreur lors de la mise à jour du produit." });
    }
  },

  async read(req, res) {
    try {
      const produits = await Produit.findAll({
        include: [
          { model: CategorieProduit },
          { model: PhotoProduit },
          { model: Statut, through: { attributes: [] } },
        ],
      });
      res.json(produits);
    } catch (error) {
      res
        .status(500)
        .json({ message: "Erreur lors de la récupération des produits." });
    }
  },

  async readOne(req, res) {
    try {
      const produit = await Produit.findByPk(req.params.id, {
        include: [{ model: CategorieProduit }, { model: PhotoProduit }],
      });
      if (!produit) {
        return res.status(404).json({ message: "Produit non trouvé." });
      }
      res.json(produit);
    } catch (error) {
      res
        .status(500)
        .json({ message: "Erreur lors de la récupération du produit." });
    }
  },

  async readProducts(req, res) {
    try {
      const produits = await Produit.findAll({
        include: [
          { model: PhotoProduit },
          { model: PrixSysteme, attributes: ["prix"] },
          { model: CategorieProduit },
          { model: Statut },
          { model: Saison },
          // { model: DisponibiliteProduit },
        ],
      });
      res.json(produits);
    } catch (error) {
      res
        .status(500)
        .json({
          message: "Erreur lors de la récupération des produits.",
          data: error,
        });
    }
  },

  async readProductsVertsFleuris(req, res) {
    try {
      const produits = await Produit.findAll({
  where: { origine: "verts_fleuris" },
  include: [
    { model: PhotoProduit },
    { model: PrixSysteme, attributes: ["prix"] },
    { model: CategorieProduit },
    { model: Statut },
    { model: Saison },
    // { model: DisponibiliteProduit },
  ],
});

      res.json(produits);
    } catch (error) {
      res
        .status(500)
        .json({
          message: "Erreur lors de la récupération des produits.",
          data: error,
        });
    }
  },
  async readProductsMedailles(req, res) {
    try {
      const produits = await Produit.findAll({
  where: {
    origine: {
      [Op.or]: ["medailles", "marché"]
    }
  },
  include: [
    { model: PhotoProduit },
    { model: PrixSysteme, attributes: ["prix"] },
    { model: CategorieProduit },
    { model: Statut },
    { model: Saison },
  ],
});


      res.json(produits);
    } catch (error) {
      res
        .status(500)
        .json({
          message: "Erreur lors de la récupération des produits.",
          data: error,
        });
    }
  },

  async delete (req, res)  {
    try {
      const produit = await Produit.findByPk(req.params.id);
      // console.log("produit 1", produit);
      console.log("req.params.id", req.params.id);
      if (!produit) {
        return res.status(404).json({ message: 'Produit non trouvé.' });
      }

  
const idProduit = req.params.id;

const verifications = [
  { nom: "DetailCmdeVfMeda", model: DetailCmdeVfMeda },
  { nom: "DetailVente", model: DetailVente },
  { nom: "DetailSaisonniere", model: DetailSaisonniere },
  { nom: "CompositionRecette", model: CompositionRecette },
  { nom: "DisponibiliteProduit", model: DisponibiliteProduit },
];

// Exécuter toutes les vérifications en parallèle
const resultats = await Promise.all(
  verifications.map(({ nom, model }) =>
    model.findOne({ where: { id_produit: idProduit } })
      .then(result => {
        console.log(`${nom}:`, result);
        return { nom, existe: !!result };
      })
  )
);

// Vérifier si au moins une liaison existe
const liaisonTrouvee = resultats.find(r => r.existe);
 console.log(`liaisonTrouvee`, liaisonTrouvee);
if (liaisonTrouvee) {
  return res.status(400).json({
    message: `Suppression interdite : le produit est utilisé dans ${liaisonTrouvee.nom}.`
  });
}
      // Supprimer les photos associées
  const objetSup = await PhotoProduit.destroy({ where: { id_produit: req.params.id } });
if (objetSup) {
  await produit.destroy();
      res.json({ message: 'Produit supprimé avec succès.' });
}
      

    } catch (error) {
      res.status(500).json({ message: 'Erreur lors de la suppression du produit.' });
    }
  }
};
