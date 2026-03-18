const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controller = require('../../controllers/detailCmdeVfMedaController');
const {validateCreateDetailCmdeVfMeda, validateUpdateDetailCmdeVfMeda } = require('../../middlewares/validateDetailCmdeVfMeda');
// router.post('/', upload.single('photo'), validatePartenaire, controller.create);

router.post('/', auth, validateCreateDetailCmdeVfMeda, controller.create);
router.get('/', auth, controller.read);
router.get('/:id', auth, controller.readOne);
router.put('/:id', auth, validateUpdateDetailCmdeVfMeda, controller.update);
router.delete('/:id', auth, controller.delete);

module.exports = router;
