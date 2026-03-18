const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/authMiddleware');
const upload = require('../../middlewares/upload');
const controleLogoPartenaire = require('../../controllers/logoPartenaireController');

router.post('/create', upload.array('images', 5), auth, controleLogoPartenaire.create);
router.get('/read_private', auth, controleLogoPartenaire.read_private);
router.put('/update/:id', upload.array('images', 5), auth, controleLogoPartenaire.update);
router.delete('/delete/:id', auth, controleLogoPartenaire.delete);



module.exports = router;
