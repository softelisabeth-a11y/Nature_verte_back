const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controller = require('../../controllers/livraisonVfMedaillesController');
const {validateCreateLivVfMedailles, validateUpdateLivVfMedailles } = require('../../middlewares/validateLivraisonVfMedailles');
// router.post('/', upload.single('photo'), validatePartenaire, controller.create);

router.post('/', auth, validateCreateLivVfMedailles, controller.create);
router.get('/', auth, controller.read);
router.get('/:id', auth, controller.readOne);
router.put('/:id', auth, validateUpdateLivVfMedailles, controller.update);
router.delete('/:id', auth, controller.delete);

module.exports = router;
