const { sequelize } = require('../models');
const { readOne } = require('./bordereauLivraisonVfController');
const Partenaire = require('../models/Partenaire')(sequelize, require('sequelize').DataTypes);

module.exports = {
  // Créer un partenaire
   async create(req, res) {
    try {

      const partenaire = await Partenaire.create(req.body);
      res.status(201).json(partenaire);
    } catch (err) {
       if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      erreurs: err.errors.map(e => e.message)
    });
  }

  if (err.name === 'SequelizeUniqueConstraintError') {
    // Fallback : PostgreSQL renvoie son propre message dans err.original.detail
    const message = err.errors.length
      ? err.errors.map(e => e.message)
      : [err.original?.detail || "Valeur en double détectée."];

    return res.status(400).json({ erreurs: message });
  }

  console.error('❌ Erreur interne :', err);
  return res.status(500).json({ message: "Erreur interne du serveur." });
    }
  },

  // Lister tous les partenaires
  async read(req, res) {
    try {
      const partenaires = await Partenaire.findAll({order: [["id_boutique", "Asc"]],});
      res.json(partenaires);
    //   res.json({user_info :req.user});
    } catch (err) {
      res.status(500).json({ message: "Erreur de récupération." });
    }
  },

  // Récupérer un partenaire par ID
  async readOne(req, res) {
    try {
      const partenaire = await Partenaire.findByPk(req.params.id);
      if (!partenaire) return res.status(404).json({ message: "Partenaire introuvable." });
      res.json(partenaire);
    } catch (err) {
      res.status(500).json({ message: "Erreur serveur." });
    }
  },

  // Modifier un partenaire
  async update(req, res) {
    try {
      const partenaire = await Partenaire.findByPk(req.params.id);
      if (!partenaire) return res.status(404).json({ message: "Partenaire introuvable." });

      await partenaire.update(req.body);
      res.json(partenaire);
    } catch (err) {
      if (err.name === 'SequelizeValidationError') {
        return res.status(400).json({ erreurs: err.errors.map(e => e.message) });
      }
      res.status(500).json({ message: "Erreur lors de la mise à jour." });
    }
  },

  // Supprimer un partenaire
  async delete(req, res) {
    try {
      const partenaire = await Partenaire.findByPk(req.params.id);
      if (!partenaire) return res.status(404).json({ message: "Partenaire introuvable." });

      await partenaire.destroy();
      res.json({ message: "Partenaire supprimé." });
    } catch (err) {
      res.status(500).json({ message: "Erreur lors de la suppression." });
    }
  }
};
