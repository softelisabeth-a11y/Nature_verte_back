// middlewares/validateProduit.js
const { body } = require('express-validator');

const validateCreateRejetBoutique = [
   body('date_rejet')
    .notEmpty().withMessage('La date est requise.'),

   body('quantite')
    .notEmpty().withMessage('Le montant est requis.')
    .isDecimal().withMessage('Le montant doit être un nombre décimal.'),

  body('id_boutique')
    .notEmpty().withMessage("La livraison est requise.")
    .isInt().withMessage("L'id de la commande doit être un entier."),

  body('id_produit')
    .notEmpty().withMessage("Le produit est requise.")
    .isInt().withMessage("L'id du produit doit être un entier.")
];

const validateUpdateRejetBoutique = [
 body('date_rejet')
    .optional()
    .notEmpty().withMessage('La date est requise.'),

 body('quantite')
    .optional()
    .notEmpty().withMessage('Le montant est requis.')
    .isDecimal().withMessage('Le montant doit être un nombre décimal.'),


  body('id_boutique')
    .optional()
    .notEmpty().withMessage("La livraison est requise.")
    .isInt().withMessage("L'id de la commande doit être un entier."),

  body('id_produit')
    .optional()
    .notEmpty().withMessage("Le produit est requise.")
    .isInt().withMessage("L'id du produit doit être un entier.")
];

module.exports = {
  validateCreateRejetBoutique,
  validateUpdateRejetBoutique
};
