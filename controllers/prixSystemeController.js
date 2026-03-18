const { PrixSysteme } = require('../models');
const { validationResult } = require('express-validator');

module.exports = {

   async create(req, res) {
    try {

    const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

      const newprixSysteme = await PrixSysteme.create(req.body);
      res.status(201).json(newprixSysteme);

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
      const prixSysteme = await PrixSysteme.findAll();
      res.json(prixSysteme);
    //   res.json({user_info :req.user});
    } catch (err) {
      res.status(500).json({ message: "Erreur de récupération." });
    }
  },

  // Récupérer commandes par ID
  async readOne(req, res) {
    try {
      const prixSysteme = await PrixSysteme.findByPk(req.params.id);
      if (!prixSysteme) return res.status(404).json({ message: "Prix système introuvable." });
      res.json(prixSysteme);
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
      const prixSysteme = await PrixSysteme.findByPk(req.params.id);
      if (!prixSysteme) return res.status(404).json({ message: "Prix système introuvable." });

      await prixSysteme.update(req.body);
      res.json(prixSysteme);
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
      const prixSysteme = await PrixSysteme.findByPk(req.params.id);
      if (!prixSysteme) return res.status(404).json({ message: "Prix système introuvable." });

      await prixSysteme.destroy();
      res.json({ message: "Prix système supprimé." });
    } catch (err) {
      res.status(500).json({ message: "Erreur lors de la suppression." });
    }
  }
};
