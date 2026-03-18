const express = require('express');
const router = express.Router();
// const auth = require('../middlewares/authMiddleware');
const controllerClient = require('../../controllers/clientController');

router.post('/api', controllerClient.createClient);
router.post('/api/create_commande', controllerClient.createVenteClient);
router.post('/api/auth', controllerClient.authenticateClient);
router.get('/api', controllerClient.listClient);
router.get('/api/commande', controllerClient.recuperationMultipleVente);
router.put('/api/:id', controllerClient.updateClient);

module.exports = router;
