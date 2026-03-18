// controllers/categorieProduitController.js
const { Recette, CompositionRecette, Produit, PhotoProduit, PrixSysteme,   Saison,
  Statut,
  CategorieProduit, } = require("../models");
const { ValidationError, UniqueConstraintError } = require("sequelize");
const { validationResult } = require('express-validator');

module.exports  = { 
  async create(req, res)  {
  try {
    const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ erreurs: errors.array() });
  console.log('req.body', req.body);
    const recette = await Recette.create(req.body);
    res.status(201).json(recette);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la création", erreur: error.message });
  }
},

async read (req, res) {
  try {
    const recettes = await Recette.findAll({
      include: [
        {
          model: CompositionRecette,
          attributes: ["id_composition", "quantite"],
          include: [  {   model: Produit, include: [  
            { model: PhotoProduit }, 
            { model: PrixSysteme },
            { model: Saison },
            { model: Statut },
            { model: CategorieProduit },
          ]  } ]
        },
        // {
        //   model: Produit
        
        // }
      ]
    });

    res.json(recettes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération des recettes." });
  }
},


async readOne(req, res)  {
  try {
    const recette = await Recette.findByPk(req.params.id);
    if (!recette) return res.status(404).json({ message: "Recette non trouvée." });
    res.json(recette);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la recherche." });
  }
},

 async update (req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ erreurs: errors.array() });

  try {
    const recette = await Recette.findByPk(req.params.id);
    if (!recette) return res.status(404).json({ message: "recette non trouvée." });

    await recette.update(req.body);
    res.json(recette);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la mise à jour." });
  }
},

 async delete (req, res) {
  try {
    const recette = await Recette.findByPk(req.params.id);
    if (!recette) return res.status(404).json({ message: "recette non trouvée." });

    await recette.destroy();
    res.json({ message: "recette supprimée avec succès." });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression." });
  }
}
};
