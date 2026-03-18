const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controllerSaison = require('../../controllers/saisonController');

router.post('/create', auth, controllerSaison.create);
router.post('/create/saisonnalite', auth, controllerSaison.createSainnalite);
router.post('/delete/saisonnalite', auth, controllerSaison.deleteSaisonnalite);
router.get('/read', auth, controllerSaison.read);
router.put('/update/:id_saison', auth, controllerSaison.update);
router.delete('/delete/:id', auth, controllerSaison.delete);  
router.get('/read/saison_with_produit', controllerSaison.read_with_produit);


module.exports = router;
