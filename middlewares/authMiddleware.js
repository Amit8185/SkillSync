const jwt = require("jsonwebtoken")
const dotenv = require("dotenv");
dotenv.config();
const User = require('../models/user')
const protect = async(req,res,next)=>{
    const token = req.cookies.token;
    if (!token){
        return res.status(401).json({message:"Not authorized,no token"})
    }
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id).select("-password");
        next();
    }catch(error){
        console.error(error.message);
        res.status(401).json({message:"Not authorized,token invalid"})
        
    }
}
module.exports = protect;