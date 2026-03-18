const express = require('express');
const router = express.Router();
// const auth = require('../middlewares/authMiddleware');
const controllerSaison = require('../../controllers/saisonController');

router.post('/', controllerSaison.create);
router.get('/read', controllerSaison.read);
router.put('/:id_saison', controllerSaison.update);
router.get('/read/saison_with_produit', controllerSaison.read_with_produit);


module.exports = router;
