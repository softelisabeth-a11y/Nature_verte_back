// middleware/validateBoutique.js
const { body } = require('express-validator');

const validateCreateBoutique = [
  body('nom')
    .notEmpty().withMessage('Le nom de la boutique est requis.')
    .isLength({ min: 2 }).withMessage('Le nom doit contenir au moins 2 caractères.'),

  body('adresse')
    .optional()
    .isLength({ min: 3 }).withMessage("L'adresse doit contenir au moins 3 caractères."),

//   body('telephone')
//     .optional()
//     .isMobilePhone('fr-FR').withMessage('Numéro de téléphone invalide.'),

//   body('actif')
//     .optional()
//     .isBoolean().withMessage('Le champ actif doit être un booléen.')
];
const validateUpdateBoutique = [
  body('nom')
    .optional()
    .notEmpty().withMessage('Le nom de la boutique est requis.')
    .isLength({ min: 2 }).withMessage('Le nom doit contenir au moins 2 caractères.'),

  body('adresse')
    .optional()
    .isLength({ min: 3 }).withMessage("L'adresse doit contenir au moins 3 caractères."),

];

module.exports = {validateCreateBoutique, validateUpdateBoutique};
