// middlewares/validateProduit.js
const { body } = require('express-validator');

const validateCreateSauvegardePrixSysteme = [
   body('date_sauvegarde')
    .notEmpty().withMessage('La date est requise.'),

   body('date_prix')
    .notEmpty().withMessage('La date est requise.'),

   body('prix')
    .notEmpty().withMessage('Le montant est requis.')
    .isDecimal().withMessage('Le montant doit être un nombre décimal.'),


];

const validateUpdateSauvegardePrixSysteme = [
 body('date_sauvegarde')
    .optional()
    .notEmpty().withMessage('La date est requise.'),

 body('date_prix')
    .optional()
    .notEmpty().withMessage('La date est requise.'),

 body('prix')
    .optional()
    .notEmpty().withMessage('Le montant est requis.')
    .isDecimal().withMessage('Le montant doit être un nombre décimal.'),

];

module.exports = {
  validateCreateSauvegardePrixSysteme,
  validateUpdateSauvegardePrixSysteme
};
