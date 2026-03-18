const express = require('express');
const router = express.Router();
const controleLogoPartenaire = require('../../controllers/logoPartenaireController');

router.get('/', controleLogoPartenaire.read_logo_valide);

module.exports = router;
