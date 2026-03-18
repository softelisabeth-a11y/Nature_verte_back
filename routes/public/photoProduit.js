// routes/private/photoProduit.js
const express = require('express');
const router = express.Router();
const controller = require('../../controllers/photoProduitController');

// 🔐 Auth obligatoire
router.get('/:id', controller.read);

module.exports = router;
