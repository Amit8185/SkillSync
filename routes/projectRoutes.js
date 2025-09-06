const express = require("express");
const { createProject,getAllProjects,getMyProjects, toggleBookmark, getBookmarkedProjects } = require("../controllers/projectController");
const upload = require("../middlewares/upload");
const protect = require("../middlewares/authMiddleware");
const router = express.Router();

router.post('/',protect,upload.single("image"),createProject);
router.get('/',getAllProjects);
router.get('/me',protect,getMyProjects)
//Bookmark/Unbookmark project (toggle)
router.post("/:id/bookmark",protect,toggleBookmark)
//Get all bookmarked projects of logged-in user
router.get('/bookmarks',protect,getBookmarkedProjects);
module.exports=router;