const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controller = require('../../controllers/detailLivVfMedaController');
const {validateCreateDetailLivVfMeda, validateUpdateDetailLivVfMeda } = require('../../middlewares/validateDetailLivVfMeda');
// router.post('/', upload.single('photo'), validatePartenaire, controller.create);

router.post('/', auth, validateCreateDetailLivVfMeda, controller.create);
router.get('/', auth, controller.read);
router.get('/:id', auth, controller.readOne);
router.put('/:id', auth, validateUpdateDetailLivVfMeda, controller.update);
router.delete('/:id', auth, controller.delete);

module.exports = router;
