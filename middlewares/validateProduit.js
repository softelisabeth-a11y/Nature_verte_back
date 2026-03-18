// middlewares/validateProduit.js
const { body } = require('express-validator');

const validateCreateProduit = [
  body('lib_produit')
    .notEmpty().withMessage('Le libellé du produit est requis.')
    .isLength({ min: 2 }).withMessage('Le libellé est trop court.'),

  body('unite_vente')
    .isIn(['Kg', 'Botte', 'Unité', 'Litre'])
    .withMessage('unite de vente invalide.'),

  body('origine')
    .notEmpty().withMessage("L'origine est requise.")
    .isIn(['verts_fleuris', 'marché', 'medailles']).withMessage("Origine invalide."),

  body('id_cat')
    .notEmpty().withMessage("La catégorie est requise.")
    .isInt().withMessage("L'id de catégorie doit être un entier.")
];

const validateUpdateProduit = [
  body('lib_produit')
    .optional()
    .isLength({ min: 2 }).withMessage('Le libellé est trop court.'),

body('unite_vente')
    .optional()
    .isIn(['Kg', 'Botte', 'Unité', 'Litre'])
    .withMessage('unite de vente invalide.'),

  body('origine')
    .optional()
    .isIn(['verts_fleuris', 'marché', 'medailles']).withMessage("Origine invalide."),

  body('id_cat')
    .optional()
    .isInt().withMessage("L'id de catégorie doit être un entier.")
];

module.exports = {
  validateCreateProduit,
  validateUpdateProduit
};
