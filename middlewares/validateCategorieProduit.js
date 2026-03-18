// middlewares/validateCategorieProduit.js
const { body } = require('express-validator');

const validateCreateCategorie = [
  body('lib_cat')
    .notEmpty().withMessage('Le libellé est requis.')
    .isLength({ min: 2 }).withMessage('Le libellé doit contenir au moins 2 caractères.')
];

const validateUpdateCategorie = [
  body('lib_cat')
    .optional()
    .isLength({ min: 2 }).withMessage('Le libellé doit contenir au moins 2 caractères.')
];

module.exports = {
  validateCreateCategorie,
  validateUpdateCategorie
};
