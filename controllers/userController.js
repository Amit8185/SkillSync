const User = require('../models/user');
const uploadImageToCloudinary = require('../utils/uploadImage');

const updatedProfile = async(req,res)=>{
    try{
    const userId = req.user._id;

    const {name,bio,skills,github,linkedin}=req.body;

    let profilePicUrl = req.user.profilePic; // default current one

    if(req.file){
        profilePicUrl = await uploadImageToCloudinary(req.file.buffer,"skillSync/profilePics")
    }

    const updatedUser= await User.findByIdAndUpdate(userId,{
        name,
        bio,
        skills:skills? skills.split(',').map((s)=>s.trim()):[],
        github,
        linkedin,
        profilePic:profilePicUrl,
    },{new:true}).select("-password");

    res.status(200).json({
        message:"Profile updated successfully",
        user:updatedUser,
    });
}catch(error){
    console.error("Update error:",error.message);
    res.status(500).json({message:"Something went wrong"})
}
};
const uploadResume = async(req,res)=>{
    try{
        if(!req.file){
            return res.status(400).json({message:"Please upload a resume file"});
        }   
        const pdfUrl = await uploadImageToCloudinary(req.file.buffer,"sillSync/resumes")   

        const updatedUser = await User.findByIdAndUpdate(
            req.user._id,
            {resume:pdfUrl},
            {new:true}
        ).select("-password");
        res.status(200).json({message:"Resume uploaded successfully",
            resumeUrl:updatedUser.resume,
        })
    }catch(error){
        console.error("Resume Upload error:", error.message);
        res.status(500).json({message:"failed to upload resume"})
        
    }

}

module.exports={
    updatedProfile,uploadResume,
}