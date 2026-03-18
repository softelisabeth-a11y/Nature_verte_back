// controllers/produitController.js
const { DisponibiliteProduit, Produit, Statut, PhotoProduit } = require('../models');
const { validationResult } = require('express-validator');

module.exports = {
//     async create (req, res) {
//   try {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) return res.status(400).json({ erreurs: errors.array().map(e => e.msg) });

//     const { lib_produit, origine, id_cat } = req.body;
//     const produit = await Produit.create({ lib_produit, origine, id_cat });

//     if (req.files && req.files.length > 0) {
//       const photos = req.files.map(file => ({
//         chemin: file.path,
//         id_produit: produit.id_produit
//       }));
//       await PhotoProduit.bulkCreate(photos);
//     }

//     res.status(201).json({ message: "Produit créé avec succès", produit });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Erreur lors de la création du produit" });
//   }
// },

// async update (req, res)  {
//   try {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) return res.status(400).json({ erreurs: errors.array().map(e => e.msg) });

//     const produit = await Produit.findByPk(req.params.id);
//     if (!produit) return res.status(404).json({ message: 'Produit introuvable.' });

//     const { lib_produit, origine, id_cat } = req.body;
//     await produit.update({ lib_produit, origine, id_cat });

//     // S’il y a de nouvelles photos à ajouter
//     if (req.files && req.files.length > 0) {
//       const nouvellesPhotos = req.files.map(file => ({
//         chemin: file.path,
//         id_produit: produit.id_produit
//       }));
//       await PhotoProduit.bulkCreate(nouvellesPhotos);
//     }

//     res.json({ message: 'Produit mis à jour avec succès.', produit });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Erreur lors de la mise à jour du produit.' });
//   }
// },
// id: item.Produit?.id_produit,
//   libelle: item.Produit?.lib_produit,
//   statut: item.Statut?.lib_statut,
async read (req, res) {
  try {
    
    const dispoProd = await DisponibiliteProduit.findAll({ 
  include: [
    { 
      model: Produit,
      include: [
        { model: PhotoProduit }  // Inclusion des photos du produit
      ]
    },
    { 
      model: Statut 
    }
  ]
});

const statutsBientot = ['Une Semaine', 'Deux Semaines', 'Un Mois'];

const regroupementParStatut = {};

// Parcours de la liste des produits
dispoProd.forEach(item => {
  const libStatut = item.Statut?.lib_statut;
  if (!libStatut) return;

  // Vérifie si le statut fait partie des statuts à regrouper
  const cle = statutsBientot.includes(libStatut) ? 'bientot' : libStatut.toLowerCase();

  if (!regroupementParStatut[cle]) {
    regroupementParStatut[cle] = [];
  }

  regroupementParStatut[cle].push({
    id: item.Produit?.id_produit,
    libelle: item.Produit?.lib_produit,
    statut: libStatut,
    image : item?.Produit?.PhotoProduits.length > 0 ? item?.Produit?.PhotoProduits[0].chemin : []
  });
});

// Convertir l'objet en tableau d'objets
const resultat = Object.entries(regroupementParStatut).map(([key, value]) => ({
  [key]: value
}));

    res.json(resultat);
    // res.json(dispoProd);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération des produits.' });
  }
},
async readByProduitStatut (req, res) {
  try {
    const dispoProd = await DisponibiliteProduit.findAll({ 
      include: [{ model: Produit }, { model: Statut }]
    });
    res.json(dispoProd);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération des produits.' });
  }
}


// async findOne (req, res) {
//   try {
//     const produit = await Produit.findByPk(req.params.id, { include: [{model : CategorieProduit}, {model : PhotoProduit}]  });
//     if (!produit) {
//       return res.status(404).json({ message: 'Produit non trouvé.' });
//     }
//     res.json(produit);
//   } catch (error) {
//     res.status(500).json({ message: 'Erreur lors de la récupération du produit.' });
//   }
// },

// async delete (req, res)  {
//   try {
//     const produit = await Produit.findByPk(req.params.id);
//     if (!produit) {
//       return res.status(404).json({ message: 'Produit non trouvé.' });
//     }

//     // Vérifier s’il est lié à une commande
//     const commandeLiee = await CommandeMedailles.findOne({
//       where: { id_produit: req.params.id }
//     });

//     if (commandeLiee) {
//       return res.status(400).json({
//         message: 'Ce produit est lié à une ou plusieurs commandes. Suppression interdite.'
//       });
//     }

//     await produit.destroy();
//     res.json({ message: 'Produit supprimé avec succès.' });

//   } catch (error) {
//     res.status(500).json({ message: 'Erreur lors de la suppression du produit.' });
//   }
// }
}
