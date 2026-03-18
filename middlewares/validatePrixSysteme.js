// middlewares/validateProduit.js
const { body } = require('express-validator');

const validateCreatePrixSysteme = [
   body('date_prix')
    .notEmpty().withMessage('La date est requise.'),

   body('prix')
    .notEmpty().withMessage('Le montant est requis.')
    .isDecimal().withMessage('Le montant doit être un nombre décimal.'),

  body('id_user')
    .notEmpty().withMessage("La livraison est requise.")
    .isInt().withMessage("L'id de la commande doit être un entier."),

  body('id_produit')
    .notEmpty().withMessage("Le produit est requise.")
    .isInt().withMessage("L'id du produit doit être un entier.")
];

const validateUpdatePrixSysteme = [
 body('date_prix')
    .optional()
    .notEmpty().withMessage('La date est requise.'),

 body('prix')
    .optional()
    .notEmpty().withMessage('Le montant est requis.')
    .isDecimal().withMessage('Le montant doit être un nombre décimal.'),


  body('id_user')
    .optional()
    .notEmpty().withMessage("La livraison est requise.")
    .isInt().withMessage("L'id de la commande doit être un entier."),

  body('id_produit')
    .optional()
    .notEmpty().withMessage("Le produit est requise.")
    .isInt().withMessage("L'id du produit doit être un entier.")
];

module.exports = {
  validateCreatePrixSysteme,
  validateUpdatePrixSysteme
};
