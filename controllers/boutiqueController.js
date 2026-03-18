const { sequelize } = require('../models');
const Boutique = require('../models/Boutique')(sequelize, require('sequelize').DataTypes);
const { validationResult } = require('express-validator');


module.exports = {
  // Créer un Boutique
   async create(req, res) {
    try {
const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
      const newBoutique = await Boutique.create(req.body);
      res.status(201).json(newBoutique);
    } catch (err) {
       if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      erreurs: err.errors.map(e => e.message)
    });
  }

  if (err.name === 'SequelizeUniqueConstraintError') {
    const message = err.errors.length
      ? err.errors.map(e => e.message)
      : [err.original?.detail || "Valeur en double détectée."];

    return res.status(400).json({ erreurs: message });
  }

  console.error('❌ Erreur interne :', err);
  return res.status(500).json({ message: "Erreur interne du serveur." });
    }
  },

  // Lister tous les Boutiques
  async read(req, res) {
    try {
      const boutiques = await Boutique.findAll();
      res.json(boutiques);
    //   res.json({user_info :req.user});
    } catch (err) {
      res.status(500).json({ message: "Erreur de récupération." });
    }
  },

  // Récupérer un Boutique par ID
  async readOne(req, res) {
    try {
      const boutique = await Boutique.findByPk(req.params.id);
      if (!boutique) return res.status(404).json({ message: "Boutique introuvable." });
      res.json(boutique);
    } catch (err) {
      res.status(500).json({ message: "Erreur serveur." });
    }
  },

  // Modifier un Boutique
  async update(req, res) {
    try {
      const boutique = await Boutique.findByPk(req.params.id);
      if (!boutique) return res.status(404).json({ message: "Boutique introuvable." });
      await boutique.update(req.body);
      res.json(boutique);
    } catch (err) {
      if (err.name === 'SequelizeValidationError') {
        return res.status(400).json({ erreurs: err.errors.map(e => e.message) });
      }
      res.status(500).json({ message: "Erreur lors de la mise à jour." });
    }
  },

  // Supprimer un Boutique
  async delete(req, res) {
    try {
      const boutique = await Boutique.findByPk(req.params.id);
      if (!boutique) return res.status(404).json({ message: "Boutique introuvable." });

      await boutique.destroy();
      res.json({ message: "Boutique supprimé." });
    } catch (err) {
      res.status(500).json({ message: "Erreur lors de la suppression." });
    }
  }
};
