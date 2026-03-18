const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controller = require('../../controllers/partenaireController');
const {validateCreatePartenaire, validateUpdatePartenaire} = require('../../middlewares/validatePartenaire');

// router.post('/', upload.single('photo'), validatePartenaire, controller.create);

router.post('/',auth, validateCreatePartenaire, controller.create);
router.get('/', auth, controller.read);
router.get('/:id', auth, controller.readOne);
router.put('/:id', auth, validateUpdatePartenaire, controller.update);
router.delete('/:id', auth, controller.delete);

module.exports = router;
