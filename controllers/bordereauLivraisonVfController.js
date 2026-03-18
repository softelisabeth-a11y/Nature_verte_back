const { sequelize } = require('../models');
const BordereauLivraisonVf = require('../models/BordereauLivraisonVf')(sequelize, require('sequelize').DataTypes);
const { validationResult } = require('express-validator');

module.exports = {

   async create(req, res) {
    try {

    const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

      const newBordereauLivVf = await BordereauLivraisonVf.create(req.body);
      res.status(201).json(newBordereauLivVf);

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
  async read(req, res) {
    try {
      const livVfMeda = await LivraisonVfMedailles.findAll();
      res.json(livVfMeda);
    //   res.json({user_info :req.user});
    } catch (err) {
      res.status(500).json({ message: "Erreur de récupération." });
    }
  },

  // Récupérer commandes par ID
  async readOne(req, res) {
    try {
      const livVfMeda = await LivraisonVfMedailles.findByPk(req.params.id);
      if (!livVfMeda) return res.status(404).json({ message: "livraison Vf Medailles introuvable." });
      res.json(livVfMeda);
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
      const livVfMeda = await LivraisonVfMedailles.findByPk(req.params.id);
      if (!livVfMeda) return res.status(404).json({ message: "livraison Vf Medailles introuvable." });
console.log('req.body', req.body);
      await livVfMeda.update(req.body);
      res.json(livVfMeda);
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
      const livVfMeda = await LivraisonVfMedailles.findByPk(req.params.id);
      if (!livVfMeda) return res.status(404).json({ message: "livraison Vf Medailles introuvable." });

      await livVfMeda.destroy();
      res.json({ message: "Boutique supprimé." });
    } catch (err) {
      res.status(500).json({ message: "Erreur lors de la suppression." });
    }
  }
};
