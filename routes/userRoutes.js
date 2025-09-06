const express=require("express");
const protect = require("../middlewares/authMiddleware");
const upload = require("../middlewares/upload");
const { updatedProfile, uploadResume } = require("../controllers/userController");
const uploadPdf = require("../middlewares/uploadPdf");
const router = express.Router();

router.put('/profile',protect,upload.single("profilePic"),updatedProfile);
router.post('/resume',protect,uploadPdf.single("resume"),uploadResume)

module.exports=router;