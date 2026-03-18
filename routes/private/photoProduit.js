// routes/private/photoProduit.js
const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controller = require('../../controllers/photoProduitController');

// 🔐 Auth obligatoire

router.delete('/:id', auth, controller.supprimer);

module.exports = router;
