const express = require('express');
const router = express.Router();
// const auth = require('../middlewares/authMiddleware');
const controllerEquipe = require('../../controllers/equipeController');


router.get('/', controllerEquipe.read);



module.exports = router;
