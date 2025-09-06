const { UploadStream } = require("cloudinary");
const cloudiary = require("../config/cloudinary");
//  buffer to stream
const streamifier = require("streamifier");
const uploadImageToCloudinary =(fileBuffer,folderName)=>{
    return new Promise((resolve,reject)=>{
       const uploadStream = cloudiary.uploader.upload_stream(
            {
                folder:folderName,
                resource_type:auto,
            },
            (error,result)=>{
                if(error){
                    reject(error);
                }
                else{
                    resolve(result.secure_url)
                   
                }
            }
        )

        streamifier.createReadStream(fileBuffer).pipe(uploadStream);
    })
}

module.exports=uploadImageToCloudinary;