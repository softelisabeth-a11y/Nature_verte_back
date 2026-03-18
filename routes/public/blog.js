const express = require('express');
const router = express.Router();
// const auth = require('../middlewares/authMiddleware');
const controllerBlog = require('../../controllers/blogController');


router.get('/read', controllerBlog.read);
router.get('/read/:id', controllerBlog.readOne);
router.get('/read_multiple', controllerBlog.recuperationMultipleBlog);
router.get('/last_blog', controllerBlog.lastBlog);


module.exports = router;
