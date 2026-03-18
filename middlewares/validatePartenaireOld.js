const { body, validationResult } = require('express-validator');

const validatePartenaire = [
  body('raison_sociale')
    .notEmpty().withMessage('La raison sociale est obligatoire.'),

  body('ifu')
    .notEmpty().withMessage("L'IFU est obligatoire.")
    .isInt().withMessage("L'IFU doit être un nombre entier."),

  // middleware pour retourner les erreurs
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ erreurs: errors.array().map(err => err.msg) });
    }
    next();
  }
];

module.exports = validatePartenaire;
