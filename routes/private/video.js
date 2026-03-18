// routes/private/produits.js
const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const upload = require('../../middlewares/multerVideos');
const controller = require('../../controllers/videoController');

router.get('/read', controller.read_private);

router.post(
  '/create',
  auth,
  upload.array('video', 5),
  controller.create
);

router.put(
  '/update/:id',
  auth,
  upload.array('video', 5),
  controller.update
);

router.delete('/delete/:id', auth, controller.delete);

module.exports = router;
