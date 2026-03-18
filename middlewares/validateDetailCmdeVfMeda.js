// middlewares/validateProduit.js
const { body } = require('express-validator');

const validateCreateDetailCmdeVfMeda = [
   body('quantite')
    .notEmpty().withMessage('Le montant est requis.')
    .isDecimal().withMessage('Le montant doit être un nombre décimal.'),

  body('id_commande_medailles')
    .notEmpty().withMessage("La commande est requise.")
    .isInt().withMessage("L'id de la commande doit être un entier."),

  body('id_produit')
    .notEmpty().withMessage("Le produit est requise.")
    .isInt().withMessage("L'id du produit doit être un entier.")
];

const validateUpdateDetailCmdeVfMeda = [
 body('quantite')
    .optional()
    .notEmpty().withMessage('Le montant est requis.')
    .isDecimal().withMessage('Le montant doit être un nombre décimal.'),


  body('id_commande_medailles')
    .optional()
    .notEmpty().withMessage("La commande est requise.")
    .isInt().withMessage("L'id de la commande doit être un entier."),

  body('id_produit')
    .optional()
    .notEmpty().withMessage("Le produit est requise.")
    .isInt().withMessage("L'id du produit doit être un entier.")
];

module.exports = {
  validateCreateDetailCmdeVfMeda,
  validateUpdateDetailCmdeVfMeda
};
