const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controllerStatut = require('../../controllers/statutController');

router.post('/create', auth, controllerStatut.create);
router.post('/disponibilite/create', auth, controllerStatut.createDisponibilite);
router.post('/disponibilite/delete', auth, controllerStatut.deleteDisponibilite);
router.get('/read', auth, controllerStatut.read);
router.put('/update/:id_statut', auth, controllerStatut.update);
router.delete('/delete/:id', auth, controllerStatut.delete);  


module.exports = router;
