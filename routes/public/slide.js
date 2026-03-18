// routes/private/categorieProduit.js
const express = require('express');
const router = express.Router();
const controller = require('../../controllers/slideController');

router.get('/index', controller.read_slide_index);
router.get('/boutique', controller.read_slide_boutique);

module.exports = router;

