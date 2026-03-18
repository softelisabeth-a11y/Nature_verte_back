const express = require('express');
const router = express.Router();
// const auth = require('../middlewares/authMiddleware');
const controllerCommandePro = require('../../controllers/commandeController');

router.post('/api/', controllerCommandePro.create);
router.get('/api/:id_commande_pro', controllerCommandePro.readOne);
router.get('/api/:id_client_pro', controllerCommandePro.recupererCommandeClient);
router.get('/api/:id_client_pro/:date/:date_debut/:date_fin', controllerCommandePro.recuperationMultiple);


module.exports = router;
