const express = require('express');
const router = express.Router();
// const auth = require('../middlewares/authMiddleware');
const controllerMission = require('../../controllers/missionController');


router.get('/', controllerMission.read);



module.exports = router;
