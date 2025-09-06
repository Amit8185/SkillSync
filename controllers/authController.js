const User = require('../models/user');
const user = require('../models/user');
const jwt = require("jsonwebtoken")
const dotenv = require('dotenv');
dotenv.config();
// JWT Token generator function

const generateToken =(userId)=>{
    return jwt.sign({id:userId},process.env.JWT_SECRET,{expiresIn:"7d"})
}

const sendToken = (res,user,statusCode)=>{
    let token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'7d'})
    //send tokein in cookie
    res.status(statusCode)
    .cookie("token",token,{
        httpOnly:true,
        secure:process.env.NODE_ENV ==="production",
        sameSite:"strict",
        maxAge:7*24*60*60*1000,
    }).json({
        _id:user._id,
        name:user.name,
        email:user.email
    })
}

const registerUser = async(req,res)=>{
    const {name,email,password} = req.body;
    if(!name||!email||!password){
        return res.status(400).json({message:"please provide all fields"})
    }
    const userExists = await User.findOne({email})
    if(userExists){
        return res.status(400).json({message:"User already exists"})
    }

    const user = await User.create({name,email,password});

    return sendToken(res,user,201)
}

const loginUser = async (req,res)=>{
    const {email,password} = req.body;
    if(!email||!password){
        return res.status(400).json({message:"Please provide email and password"})
    }

    const user = await User.findOne({email});
    if(!user){
        return res.status(401).json({message:"Invalid credentials"})
    }

    const isMatch = await user.matchPassword(password);
    if(!isMatch){
        return res.status(401).json({message:"Invalid credentials"})
    }

    return sendToken(res,user,200)
}  

const logoutUser = (req,res,)=>{
    try{
        res.clearCookie("token")
        return res.status(200).json({message:"logout successfully"})
    }catch(error){
        res.status(500).json(error)
    }
    
}

module.exports={registerUser,loginUser,logoutUser};