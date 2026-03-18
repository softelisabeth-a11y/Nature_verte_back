const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const controller = require('../../controllers/factureVfController');
const {validateCreateFactureVf } = require('../../middlewares/validateFactureVf');
// router.post('/', upload.single('photo'), validatePartenaire, controller.create);

router.post('/', auth, validateCreateFactureVf, controller.create);
// router.get('/', auth, controller.list);
// router.get('/:id', auth, controller.findOne);
// router.put('/:id', auth, validateUpdateLivVfMedailles, controller.update);
// router.delete('/:id', auth, controller.delete);

module.exports = router;
