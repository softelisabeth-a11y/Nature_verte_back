const express = require('express');
const router = express.Router();
// const auth = require('../middlewares/authMiddleware');
const controllerClientPro = require('../../controllers/clientProController');

router.post('/api', controllerClientPro.create);
router.get('/api', controllerClientPro.read);
router.put('/api/:id', controllerClientPro.update);


module.exports = router;
