// routes/private/categorieProduit.js
const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controller = require('../../controllers/ventDirecteController');

// router.post('/', auth, validateCreateCategorie, controller.create);
// router.put('/:id', auth, validateUpdateCategorie, controller.update);
router.get('/', auth, controller.readVenteDirecte);
router.put('/update_recep_clause/:id', auth, controller.updateReceptionnerBoucler);
router.post('/update_quantite_livree', auth, controller.updateQuantiteLivree);


module.exports = router;

