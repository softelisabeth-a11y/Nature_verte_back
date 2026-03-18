const express = require('express');
const router = express.Router();
const controllerAvis = require('../../controllers/avisController');

router.get('/', controllerAvis.read_avis_valide);
router.post('/create', controllerAvis.create);

module.exports = router;
