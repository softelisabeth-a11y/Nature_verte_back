// routes/private/categorieProduit.js
const express = require('express');
const router = express.Router();
const controller = require('../../controllers/videoController');

router.get('/index', controller.read_video_index);
router.get('/boutique', controller.read_video_boutique);

module.exports = router;

