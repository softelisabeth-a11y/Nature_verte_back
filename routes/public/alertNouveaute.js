const express = require('express');
const router = express.Router();
// const auth = require('../middlewares/authMiddleware');
const controllerAlertNouveaute = require('../../controllers/alertNouveauteController');

router.post('/', controllerAlertNouveaute.create);


module.exports = router;
