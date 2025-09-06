const mongoose = require("mongoose");
const bcrypt = require('bcryptjs')

const userSchema = new mongoose.Schema(
    {
        name:{
            type:String,
            required:true
        },
        email:{
            type:String,
            required:true,
            unique:true,
            lowercase:true,
            match:[/\S+@\S+\.\S+/,"invalid email format"]
        },
        password:{
            type:String,
            required:true,
            minlength:6
        },
        bio:{
            type:String,
            default:"",
        },
        skills:{
            type:[String],
            default:[],
        },
        github:{
            type:String,
            default:"",
        },
        linkedin:{
            type:String,
            default:"",
        },
        profilePic:{
            type:String,
            default:"",  //cloudinary URL
        },
        bookmarkedProjects:[
            {
                type:mongoose.Schema.Types.ObjectId,
                ref:"Project",
            }
        ],
        resume:{
            type:String,
            default:"",
        }

    }
)


        // Hash the password before saving
        userSchema.pre('save',async function(next){
            if(!this.isModified("password")) return next();
            try {
                const salt = await bcrypt.genSalt(10);
                this.password = await bcrypt.hash(this.password,salt);
                next();
            } catch (error) {
                return next(error);
            }
        })

        userSchema.methods.matchPassword = async function (enteredPassword){
            return await bcrypt.compare(enteredPassword,this.password)

        }

const User = mongoose.model("User",userSchema);

module.exports=User;