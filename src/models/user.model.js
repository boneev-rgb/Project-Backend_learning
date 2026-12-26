import mongoose ,{Schema} from "mongoose";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"


const userSchema = new Schema({

    username:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        index:true //this helps in searching 
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true, 
    },

    fullname:{
        type:String,
        required:true,
        trim:true,
        index:true 
    },

    avatar:{
        type:String, // cloud ka url se joh aayega uski string
        required:true,
    },
    coverImage:{
        type:String, // again from cloud
        
    },
    watchHistory:[
        {
            type:Schema.Types.ObjectId,
            ref:"Video"
        }
    ],
    password:{
        type:String,
        required:[true,'Password is required']
    },
    refreshToken:{
        type:String
    }


},{timestamps:true})

userSchema.pre("save", async function (next) {
    if(! this.isModified("password")){
        return next(); // can do either negative check or normal check here we have used negative check
    }
    this.password = bcrypt.hash(this.password,5) // 5 is no of rounds of algo we have to encrpyt when password is chang not every time
    next()
})

userSchema.methods.isPasswordCorrect = async function (password) {
   return await bcrypt.compare(password,this.password)
}

userSchema.methods.generateAccessToken = function (){
   return jwt.sign({
        _id: this._id,
        email:this.email,
        username:this.username,
        fullname:this.fullname
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
        expiresIn : process.env.ACCESS_TOKEN_EXPIRY
    }
)
}
userSchema.methods.generateRefreshToken = function (){
   return jwt.sign({
        _id: this._id,
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
        expiresIn : process.env.REFRESH_TOKEN_EXPIRY
    }
    )
}



export const  User= mongoose.model("User",userSchema)