// routes/private/categorieProduit.js
const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controller = require('../../controllers/categorieProduitController');
const { validateCreateCategorie, validateUpdateCategorie } = require('../../middlewares/validateCategorieProduit');

router.post('/create', auth, validateCreateCategorie, controller.create);
router.put('/update/:id', auth, validateUpdateCategorie, controller.update);
router.delete('/delete/:id', auth, controller.delete);

module.exports = router;

