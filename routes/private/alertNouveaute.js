const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controllerAlertNouveaute = require('../../controllers/alertNouveauteController');

router.get('/read', auth, controllerAlertNouveaute.read);
router.put('/update/:id', auth, controllerAlertNouveaute.update);
router.delete('/delete/:id', auth, controllerAlertNouveaute.delete);



module.exports = router;
