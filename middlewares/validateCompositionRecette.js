// middlewares/validateProduit.js
const { body } = require('express-validator');

const validateCreateCompositionRecette = [

   body('quantite')
    .notEmpty().withMessage('La quantité est requis.')
    .isDecimal().withMessage('La quantité doit être un nombre décimal.'),

  body('id_recette')
    .notEmpty().withMessage("La recette est requise.")
    .isInt().withMessage("L'id de la recette doit être un entier."),

  body('id_produit')
    .notEmpty().withMessage("Le produit est requise.")
    .isInt().withMessage("L'id du produit doit être un entier.")
];

const validateUpdateCompositionRecette = [

 body('quantite')
    .optional()
    .notEmpty().withMessage('La quantité est requis.')
    .isDecimal().withMessage('La quantité doit être un nombre décimal.'),


  body('id_recette')
    .optional()
    .notEmpty().withMessage("La recette est requise.")
    .isInt().withMessage("L'id de la recette doit être un entier."),

  body('id_produit')
    .optional()
    .notEmpty().withMessage("Le produit est requise.")
    .isInt().withMessage("L'id du produit doit être un entier.")
];

module.exports = {
  validateCreateCompositionRecette,
  validateUpdateCompositionRecette
};
