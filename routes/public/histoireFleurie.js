const express = require('express');
const router = express.Router();
// const auth = require('../middlewares/authMiddleware');
const controllerHistoireFleurie = require('../../controllers/histoireFleurieController');


router.get('/read', controllerHistoireFleurie.read);



module.exports = router;
