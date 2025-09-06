const express = require("express");
const { registerUser, loginUser,logoutUser } = require("../controllers/authController");
const protect = require("../middlewares/authMiddleware");
const upload = require("../middlewares/upload");
const uploadImageToCloudinary = require("../utils/uploadImage");
const router =express.Router();
// Route: POST /api/auth/signup
router.post('/signup',registerUser)

// Route: Post /api/auth/login
router.post('/login',loginUser)
router.post('/logout',logoutUser)

router.get('/me',protect,(req,res)=>{
    res.status(200).json({
        message:"Accessed protected route",
        user:req.user,
    })
})


module.exports=router;


