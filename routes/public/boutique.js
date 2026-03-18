const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controller = require('../../controllers/boutiqueController');
const {validateCreateBoutique, validateUpdateBoutique} = require('../../middlewares/validateBoutique');

// router.post('/', upload.single('photo'), validatePartenaire, controller.create);

router.post('/',auth, validateCreateBoutique, controller.create);
router.get('/read', controller.read);
router.get('/:id', auth, controller.readOne);
router.put('/:id', auth, validateUpdateBoutique, controller.update);
router.delete('/:id', auth, controller.delete);

module.exports = router;
