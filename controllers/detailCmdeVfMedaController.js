const { DetailCmdeVfMeda } = require('../models');
const { validationResult } = require('express-validator');

module.exports = {

   async create(req, res) {
    try {

    const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

      const newDetailCmdeVfMeda = await DetailCmdeVfMeda.create(req.body);
      res.status(201).json(newDetailCmdeVfMeda);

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
      const newDetailCmdeVfMeda = await DetailCmdeVfMeda.findAll();
      res.json(newDetailCmdeVfMeda);
    //   res.json({user_info :req.user});
    } catch (err) {
      res.status(500).json({ message: "Erreur de récupération." });
    }
  },

  // Récupérer commandes par ID
  async readOne(req, res) {
    try {
      const detailCmdeVfMeda = await DetailCmdeVfMeda.findByPk(req.params.id);
      if (!detailCmdeVfMeda) return res.status(404).json({ message: "Détail commande Vf Medailles introuvable." });
      res.json(detailCmdeVfMeda);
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
      const detailCmdeVfMeda = await DetailCmdeVfMeda.findByPk(req.params.id);
      if (!detailCmdeVfMeda) return res.status(404).json({ message: "Détail commande Vf Medailles introuvable." });

      await detailCmdeVfMeda.update(req.body);
      res.json(detailCmdeVfMeda);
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
      const detailCmdeVfMeda = await DetailCmdeVfMeda.findByPk(req.params.id);
      if (!detailCmdeVfMeda) return res.status(404).json({ message: "Détail commande Vf Medailles introuvable." });

      await detailCmdeVfMeda.destroy();
      res.json({ message: "Détail commande supprimé." });
    } catch (err) {
      res.status(500).json({ message: "Erreur lors de la suppression." });
    }
  }
};
