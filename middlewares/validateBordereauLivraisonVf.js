const { body } = require('express-validator');

// ✅ Middleware pour la création (tous les champs requis)
const validateCreateBordereauLivVf = [
  body('date_bordereau')
    .notEmpty()
    .withMessage('La date de livraison de VF à Médailles est requise.'),

];

module.exports = {
  validateCreateBordereauLivVf,
  
};
