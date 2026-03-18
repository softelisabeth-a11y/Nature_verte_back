const { body } = require('express-validator');

// ✅ Middleware pour la création (tous les champs requis sauf statut)
const validateCreateCommandeMedailles = [
  body('reference')
    .notEmpty().withMessage('La référence est requise.')
    .isLength({ min: 3 }).withMessage('La référence doit contenir au moins 3 caractères.'),

  body('date_commande')
    .notEmpty().withMessage('La date de commande est requise.'),

  body('statut')
    .optional()
    .isIn(['en cours', 'éffective', 'annulée'])
    .withMessage('Statut invalide.')
];

// ✅ Middleware pour la mise à jour (tous les champs optionnels mais validés s'ils sont présents)
const validateUpdateCommandeMedailles = [
  body('reference')
    .optional()
    .isLength({ min: 3 }).withMessage('La référence doit contenir au moins 3 caractères.'),

  body('date_commande')
    .optional()
    .notEmpty().withMessage('La date de commande ne doit pas être vide.'),

  body('statut')
    .optional()
    .isIn(['en cours', 'éffective', 'annulée'])
    .withMessage('Statut invalide.')
];

module.exports = {
  validateCreateCommandeMedailles,
  validateUpdateCommandeMedailles
};
