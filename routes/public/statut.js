const express = require('express');
const router = express.Router();
// const auth = require('../middlewares/authMiddleware');
const controllerStatut = require('../../controllers/statutController');

router.get('/read', controllerStatut.read_with_produit);

module.exports = router;
