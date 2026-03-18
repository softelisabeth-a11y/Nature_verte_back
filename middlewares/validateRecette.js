// middlewares/validateCategorieProduit.js
const { body } = require('express-validator');

const validateCreateRecette = [
  body('lib_recette')
    .notEmpty().withMessage('Le libellé est requis.')
    .isLength({ min: 2 }).withMessage('Le libellé doit contenir au moins 2 caractères.')
];

const validateUpdateRecette = [
  body('lib_recette')
    .optional()
    .isLength({ min: 2 }).withMessage('Le libellé doit contenir au moins 2 caractères.')
];

module.exports = {
  validateCreateRecette,
  validateUpdateRecette
};
