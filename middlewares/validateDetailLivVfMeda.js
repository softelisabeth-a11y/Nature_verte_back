// middlewares/validateProduit.js
const { body } = require('express-validator');

const validateCreateDetailLivVfMeda = [
   body('quantite')
    .notEmpty().withMessage('Le montant est requis.')
    .isDecimal().withMessage('Le montant doit être un nombre décimal.'),

  body('id_liv_vfmedailles')
    .notEmpty().withMessage("La livraison est requise.")
    .isInt().withMessage("L'id de la livraison doit être un entier."),

  body('id_produit')
    .notEmpty().withMessage("Le produit est requise.")
    .isInt().withMessage("L'id du produit doit être un entier.")
];

const validateUpdateDetailLivVfMeda = [
 body('quantite')
    .optional()
    .notEmpty().withMessage('Le montant est requis.')
    .isDecimal().withMessage('Le montant doit être un nombre décimal.'),


  body('id_liv_vfmedailles')
    .optional()
    .notEmpty().withMessage("La livraison est requise.")
    .isInt().withMessage("L'id de la livraison doit être un entier."),

  body('id_produit')
    .optional()
    .notEmpty().withMessage("Le produit est requise.")
    .isInt().withMessage("L'id du produit doit être un entier.")
];

module.exports = {
  validateCreateDetailLivVfMeda,
  validateUpdateDetailLivVfMeda
};
