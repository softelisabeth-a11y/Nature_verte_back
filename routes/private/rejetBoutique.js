const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controller = require('../../controllers/rejetBoutiqueController');
const {validateCreateRejetBoutique, validateUpdateRejetBoutique } = require('../../middlewares/validateRejetBoutique');
// router.post('/', upload.single('photo'), validatePartenaire, controller.create);

router.post('/', auth, validateCreateRejetBoutique, controller.create);
router.get('/', auth, controller.read);
router.get('/:id', auth, controller.readOne);
router.put('/:id', auth, validateUpdateRejetBoutique, controller.update);
router.delete('/:id', auth, controller.delete);

module.exports = router;
