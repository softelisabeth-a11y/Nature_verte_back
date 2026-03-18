const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controllerSaison = require('../../controllers/saisonController');

router.post('/create', auth, controllerSaison.create);
router.get('/read', auth, controllerSaison.read);
router.put('/update/:id_saison', auth, controllerSaison.update);
router.delete('/delete/:id', auth, controllerSaison.delete);  


module.exports = router;
