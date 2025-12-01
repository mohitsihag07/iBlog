var express = require('express');
var router = express.Router();

const adminauthcontoller = require('../controller/Admin/authController');
const authcontoller = require('../controller/App/authController');
const usercontoller = require('../controller/App/userController');
const contactscontoller = require('../controller/App/contactController');
const blogcontroller = require('../controller/App/blogController');
const categoryController = require('../controller/App/categoryController');

const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/login', authcontoller.login);
router.post('/signup', authcontoller.signUp);
router.post('/updateuser', auth, usercontoller.updateUser);

router.post('/createcontact', contactscontoller.createContact);
router.get("/categories", categoryController.getCategories);

// BLOG ROUTES
router.post("/createblog", auth, upload.single("thumbnail"), blogcontroller.createBlog);
router.get("/getmyblogs", auth, blogcontroller.getMyBlogs);
router.delete("/deleteblog/:id", auth, blogcontroller.deleteBlog);
router.put("/updateblog/:id", auth, upload.single("thumbnail"), blogcontroller.updateBlog);
router.get("/getblogsbycategory/:id", blogcontroller.getBlogsByCategory);
router.get("/blogs/paginated", blogcontroller.getPaginatedBlogs);
router.get("/latestblogs", blogcontroller.getLatestBlogs);
router.get("/relatedblogs/:id", blogcontroller.getRelatedBlogs);
router.get("/blogs/paginated", auth, blogcontroller.getPaginatedBlogs);
router.get("/blog/:id", blogcontroller.getBlogById);
router.get("/myblogs/paginated", auth, blogcontroller.getMyBlogsPaginated);

// Admin Routes
router.post('/adminlogin', adminauthcontoller.login)

module.exports = router;
