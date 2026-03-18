// routes/private/categorieProduit.js
const express = require('express');
const router = express.Router();
const controller = require('../../controllers/categorieProduitController');

router.get('/', controller.read);
router.get('/:id', controller.readOne);

module.exports = router;

