const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controllerContact = require('../../controllers/contactController');


router.get('/read', auth, controllerContact.read);
router.put( '/update/:id', auth, controllerContact.update);


module.exports = router;
