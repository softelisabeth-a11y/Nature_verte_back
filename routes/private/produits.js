// routes/private/produits.js
const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const upload = require('../../middlewares/upload');
const controller = require('../../controllers/produitController');
const { validateCreateProduit, validateUpdateProduit } = require('../../middlewares/validateProduit');


router.post(
  '/create',
  auth,
  upload.array('images', 5), // jusqu'à 5 photos par produit
  validateCreateProduit,
  controller.create
);

router.get(
  '/read',
  auth,
  controller.read
);

router.get(
  '/read_produits_verts_fleuris',
  auth,
  controller.readProductsVertsFleuris
);
router.get(
  '/read_produits_medailles',
  auth,
  controller.readProductsMedailles
);

router.put(
  '/update/:id',
  auth,
  upload.array('images', 5),
  validateUpdateProduit,
  controller.update
);

router.delete('/delete/:id', auth, controller.delete);

module.exports = router;
