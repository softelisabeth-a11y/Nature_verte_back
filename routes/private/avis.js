const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controllerAvis = require('../../controllers/avisController');


router.get('/read_private', auth, controllerAvis.read_private);
router.put('/update/:id', auth, controllerAvis.update);
router.delete('/delete/:id', auth, controllerAvis.delete);



module.exports = router;
