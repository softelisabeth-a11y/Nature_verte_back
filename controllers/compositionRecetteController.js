const { CompositionRecette, Recette, Produit } = require('../models');
const { validationResult } = require('express-validator');

module.exports = {

   async create(req, res) {
    try {

    const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

      const newCompositionRecette = await CompositionRecette.create(req.body);
      res.status(201).json(newCompositionRecette);

    } catch (err) {
       if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      erreurs: err.errors.map(e => e.message)
    });
  }

  console.error('❌ Erreur interne :', err);
  return res.status(500).json({ message: "Erreur interne du serveur." });
    }
  },

  // Lister tous les Boutiques
async read (req, res) {
  try {
    const compositionRecette = await CompositionRecette.findAll({
      include: [
        {
          model: Recette,
          attributes: ["id_recette", "lib_recette"] // mets les colonnes que tu veux voir
        },
        {
          model: Produit,
          attributes: ["id_produit", "lib_produit"] // mets les colonnes que tu veux voir
        }
      ]
    });

    res.json(compositionRecette);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur de récupération." });
  }
},


  // Récupérer commandes par ID
  async readOne(req, res) {
    try {
      const compositionRecette = await CompositionRecette.findByPk(req.params.id);
      if (!compositionRecette) return res.status(404).json({ message: "Composition introuvable." });
      res.json(compositionRecette);
    } catch (err) {
      res.status(500).json({ message: "Erreur serveur." });
    }
  },

  // Modifier un Boutique
  async update(req, res) {
    try {
        const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
      const compositionRecette = await CompositionRecette.findByPk(req.params.id);
      if (!compositionRecette) return res.status(404).json({ message: "Composition introuvable." });

      await compositionRecette.update(req.body);
      res.json(compositionRecette);
    } catch (err) {
      if (err.name === 'SequelizeValidationError') {
        return res.status(400).json({ erreurs: err.errors.map(e => e.message) });
      }
      res.status(500).json({ message: "Erreur lors de la mise à jour." });
    }
  },

  // Supprimer un livraison Vf Medailles
  async delete(req, res) {
    try {
      const compositionRecette = await CompositionRecette.findByPk(req.params.id);
      if (!compositionRecette) return res.status(404).json({ message: "Composition introuvable." });

      await compositionRecette.destroy();
      res.json({ message: "Composition supprimée." });
    } catch (err) {
      res.status(500).json({ message: "Erreur lors de la suppression." });
    }
  }
};
