const express = require('express');
const router = express.Router();
// const auth = require('../middlewares/authMiddleware');
const controllerStatut = require('../../controllers/disponibliteProduitController');


router.get('/read', controllerStatut.read);



module.exports = router;
