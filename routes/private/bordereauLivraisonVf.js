const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controller = require('../../controllers/bordereauLivraisonVfController');
const {validateCreateBordereauLivVf } = require('../../middlewares/validateBordereauLivraisonVf');
// router.post('/', upload.single('photo'), validatePartenaire, controller.create);

router.post('/', auth, validateCreateBordereauLivVf, controller.create);
// router.get('/', auth, controller.list);
// router.get('/:id', auth, controller.findOne);
// router.put('/:id', auth, validateUpdateLivVfMedailles, controller.update);
// router.delete('/:id', auth, controller.delete);

module.exports = router;
