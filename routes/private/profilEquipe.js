// routes/private/produits.js
const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const upload = require('../../middlewares/upload');
const controller = require('../../controllers/profilEquipeController');


router.get('/read', auth, controller.read);
router.put(
  '/update/:id',
  auth,
  upload.array('images', 5),
  controller.update
);


module.exports = router;
