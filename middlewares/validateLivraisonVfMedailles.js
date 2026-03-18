const { body } = require('express-validator');

// ✅ Middleware pour la création (tous les champs requis)
const validateCreateLivVfMedailles = [
  body('date_livraison')
    .notEmpty()
    .withMessage('La date de livraison de VF à Médailles est requise.'),

  body('statut')
    .notEmpty()
    .withMessage('Le statut est requis.')
    .isIn(['en cours', 'livrée', 'annulée'])
    .withMessage('Statut invalide.')
];

// ✅ Middleware pour la mise à jour (champs optionnels mais validés si présents)
const validateUpdateLivVfMedailles = [
  body('date_livraison')
    .optional()
    .notEmpty()
    .withMessage('La date de livraison ne doit pas être vide.'),

  body('statut')
    .optional()
    .isIn(['en cours', 'livrée', 'annulée'])
    .withMessage('Statut invalide.')
];

module.exports = {
  validateCreateLivVfMedailles,
  validateUpdateLivVfMedailles
};
