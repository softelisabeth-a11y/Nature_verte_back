// controllers/categorieProduitController.js
const { sequelize } = require('../models');
const  CategorieProduit  = require('../models/CategorieProduits')(sequelize, require('sequelize').DataTypes);
const { validationResult } = require('express-validator');

module.exports  = { 
  async create(req, res)  {
  try {
    const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ erreurs: errors.array() });
  console.log('req.body', req.body);
    const categorie = await CategorieProduit.create(req.body);
    res.status(201).json(categorie);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la création", erreur: error.message });
  }
},

 async read (req, res)  {
  try {
    const categories = await CategorieProduit.findAll();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la récupération des catégories." });
  }
},

async readOne(req, res)  {
  try {
    const cat = await CategorieProduit.findByPk(req.params.id);
    if (!cat) return res.status(404).json({ message: "Catégorie non trouvée." });
    res.json(cat);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la recherche." });
  }
},

 async update (req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ erreurs: errors.array() });

  try {
    const cat = await CategorieProduit.findByPk(req.params.id);
    if (!cat) return res.status(404).json({ message: "Catégorie non trouvée." });

    await cat.update(req.body);
    res.json(cat);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la mise à jour." });
  }
},

 async delete (req, res) {
  try {
    const cat = await CategorieProduit.findByPk(req.params.id);
    if (!cat) return res.status(404).json({ message: "Catégorie non trouvée." });

    await cat.destroy();
    res.json({ message: "Catégorie supprimée avec succès." });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression." });
  }
}
};
