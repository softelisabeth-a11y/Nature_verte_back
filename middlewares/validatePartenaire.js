const { body } = require('express-validator');

// ✅ Middleware pour la création (tous les champs requis)
const validateCreatePartenaire = [
  body('raison_sociale')
    .notEmpty().withMessage('La raison sociale est obligatoire.'),

  body('ifu')
    .notEmpty().withMessage("L'IFU est obligatoire.")
    .isInt().withMessage("L'IFU doit être un nombre entier."),

  body('adresse')
    .optional()
    .isString().withMessage("L'adresse doit être une chaîne de caractères."),

  body('telephone')
    .optional()
    .isString().withMessage("Le téléphone doit être une chaîne de caractères.")
];

// ✅ Middleware pour la mise à jour (tous les champs optionnels mais validés s'ils sont présents)
const validateUpdatePartenaire = [
  body('raison_sociale')
    .optional()
    .notEmpty().withMessage("La raison sociale ne doit pas être vide."),

  body('ifu')
    .optional()
    .isInt().withMessage("L'IFU doit être un nombre entier."),

  body('adresse')
    .optional()
    .isString().withMessage("L'adresse doit être une chaîne de caractères."),

  body('telephone')
    .optional()
    .isString().withMessage("Le téléphone doit être une chaîne de caractères.")
];

module.exports = {
  validateCreatePartenaire,
  validateUpdatePartenaire
};
