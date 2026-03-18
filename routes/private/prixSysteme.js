const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controller = require('../../controllers/prixSystemeController');
const {validateCreatePrixSysteme, validateUpdatePrixSysteme } = require('../../middlewares/validatePrixSysteme');
// router.post('/', upload.single('photo'), validatePartenaire, controller.create);

router.post('/', auth, validateCreatePrixSysteme, controller.create);
router.put('/:id', auth, validateUpdatePrixSysteme, controller.update);
router.delete('/:id', auth, controller.delete);

module.exports = router;
