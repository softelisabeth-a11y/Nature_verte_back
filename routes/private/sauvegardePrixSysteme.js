const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controller = require('../../controllers/sauvegardePrixSystemeController');
const {validateCreateSauvegardePrixSysteme, validateUpdateSauvegardePrixSysteme } = require('../../middlewares/validateSauvegardePrixSysteme');
// router.post('/', upload.single('photo'), validatePartenaire, controller.create);

router.post('/', auth, validateCreateSauvegardePrixSysteme, controller.create);
router.put('/:id', auth, validateUpdateSauvegardePrixSysteme, controller.update);
router.get('/', auth,controller.read);
router.get('/:id',  auth, controller.readOne);
router.delete('/:id', auth, controller.delete);

module.exports = router;
