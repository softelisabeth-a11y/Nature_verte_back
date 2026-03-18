const { body } = require('express-validator');

const validateCreateFactureVf = [
  body('date_facture')
    .notEmpty().withMessage('La date est requise.'),

  body('montant_facture')
    .notEmpty().withMessage('Le montant est requis.')
    .isDecimal().withMessage('Le montant doit être un nombre décimal.')
];

module.exports = { validateCreateFactureVf };