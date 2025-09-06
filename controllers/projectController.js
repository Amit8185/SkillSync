const Project = require('../models/Project');
const User = require('../models/user');
const uploadImageToCloudinary = require('../utils/uploadImage');

const createProject = async(req,res)=>{
    try{
        const {title,description,githubLink,liveLink} = req.body;
        if(!title||!description){
            return res.status(400).json({message:"Title and description are required"});
        }

        let imageUrl="";
        if(req.file){
            imageUrl=await uploadImageToCloudinary(req.file.buffer,"skillSync/projects")  
        }

        const project = await Project.create({
            user:req.user._id,
            title,
            description,
            githubLink,
            liveLink,
            image:imageUrl,
        });

        res.status(201).json({message:"Project uploaded successfully",project})

    }catch(error){
        console.error("Project upload error:",error.message);
        res.status(500).json({message:"something went wrong"})
    }
}

const getAllProjects= async(req,res)=>{
    try{
        const projects = await Project.find()
        .populate("user","name profilePic")
        .sort({createdAt:-1});

        res.status(200).json(projects);
    }catch(error){
        res.status(500).json({message:"failed to fetch projects"})
    }
}

const getMyProjects = async(req,res)=>{
    try{
        const projects = await Project.find({user:req.user._id}).sort({createdAt:-1});

        res.status(200).json(projects);
    
    }catch(error){
        res.status(500).json({message:"Failed to fetch your projects"});
    }
}

const toggleBookmark = async(req,res)=>{
    try{
        const user = await User.findById(req.user._id);
        const projectId = req.params.id;

        const alreadyBookmarked = user.bookmarkedProjects.includes(projectId);
        if(alreadyBookmarked){
            user.bookmarkedProjects=user.bookmarkedProjects.filter(
                (id)=>id.toString()!=projectId
            );
            await user.save();
            return res.status(200).json({message:"Removed from bookmarks"});   
        }
        else{
            user.bookmarkedProjects.push(projectId);
            await user.save();
            return res.status(200).json({message:"Bookmarked successfully"})
        }
    }catch(error){
        res.status(500).json({message:"Bookmark action failed"})
    }
}

const getBookmarkedProjects = async(req,res)=>{
    try{
        const user = await User.findById(req.user._id).populate("bookmarkedProjects")
        res.status(200).json(user.bookmarkedProjects)
    }catch(error){
        res.status(500).json({message:"failed to get bookmarked projects"})
    }
}
module.exports={createProject,getMyProjects,getAllProjects,toggleBookmark,getBookmarkedProjects};