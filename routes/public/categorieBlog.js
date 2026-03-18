const express = require('express');
const router = express.Router();
// const auth = require('../middlewares/authMiddleware');
const controllerCategorieBlog = require('../../controllers/categorieBlogController');


router.get('/read', controllerCategorieBlog.read);
router.get('/read_with_blog', controllerCategorieBlog.read_with_blog);



module.exports = router;
