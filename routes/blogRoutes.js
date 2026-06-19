const express = require("express");
const router = express.Router();
// const { blogPost } = require('./../controllers/blog/blogControllers');
const blogPost = require('./../controllers/blog/blogPost');
const authMiddleware = require('./../middleware/authMiddleware');
const { blogValidator } = require('./../validations/blog/blogValidation');
const validateMiddleware = require('./../middleware/validateMiddleware');
const blogGet = require("../controllers/blog/blogGet");
const commentBlog = require('./../controllers/blog/commentBlog');
const blogDelete = require('./../controllers/blog/blogDelete')
const Blog = require('./../models/Blog');
const {singleBlog} = require("./../controllers/blog/singleBlogGet");
const { myBlogsGet } = require("../controllers/blog/myblogsGet");
const blogEdit = require("../controllers/blog/blogEdit");
const upload = require("../middleware/upload");



router.get('/blog/myBlogs', authMiddleware, myBlogsGet);
router.get('/blog/get-allBlogs', authMiddleware, blogGet);
router.get('/blog/:blogId', authMiddleware, singleBlog);
// router.get('/blog/myBlogs', authMiddleware, myBlogsGet);

router.put('/blog/:blogId/edit', authMiddleware, blogEdit);

router.post('/blog/create-blog', authMiddleware, upload.array("images", 3), blogValidator, validateMiddleware, blogPost);


router.post('/blog/:blogId/comment', authMiddleware, commentBlog);





router.delete('/blog/:blogId/delete', authMiddleware, blogDelete);


module.exports = router;