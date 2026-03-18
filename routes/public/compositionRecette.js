const express = require('express');
const router = express.Router();
// const auth = require('../middlewares/authMiddleware');
const controllerStatut = require('../../controllers/compositionRecetteController');


router.get('/', controllerStatut.read);



module.exports = router;
