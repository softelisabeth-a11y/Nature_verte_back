const express = require('express');
const router = express.Router();
// const auth = require('../middlewares/authMiddleware');
const controllerVertsFleuris = require('../../controllers/vertsFleurisController');


router.get('/read', controllerVertsFleuris.read);



module.exports = router;
