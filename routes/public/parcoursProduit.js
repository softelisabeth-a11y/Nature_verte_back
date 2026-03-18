const express = require('express');
const router = express.Router();
// const auth = require('../middlewares/authMiddleware');
const controllerParcoursProduit = require('../../controllers/parcoursProduitController');


router.get('/', controllerParcoursProduit.read);



module.exports = router;
