// routes/private/produits.js
const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controller = require('../../controllers/produitController');



router.get('/',  controller.read);
router.get('/all', controller.readProducts);
router.get('/:id', controller.readOne);

module.exports = router;
