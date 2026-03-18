const express = require('express');
const router = express.Router();
// const auth = require('../middlewares/authMiddleware');
const controllerContact = require('../../controllers/contactController');


router.post('/', controllerContact.create);

module.exports = router;
