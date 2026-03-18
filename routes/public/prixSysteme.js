const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controller = require('../../controllers/prixSystemeController');

// router.post('/', upload.single('photo'), validatePartenaire, controller.create);


router.get('/', controller.read);
router.get('/:id',  controller.readOne);
module.exports = router;
