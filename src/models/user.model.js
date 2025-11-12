import mongoose, { schema } from 'mongoose';
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"

const userSchema = new mongoose.schema({
    userName: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        index: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    fullName: {
        type: String,
        required: true,
        trim: true,
        index: true
    },
    avatar: {
        type: String, //cloudinary service
        required: true

    },
    coverImage: {
        type: String
    },
    watchHistory: [{
        type: Schema.Types.ObjaecId,
        ref: "Video"
    }],
    password: {
        type: String,
        required: [true, "Password is required"],
    },
    refreshToken: {
        type: String
    },

},
    {
        timestamps: true
    })

userSchema.pre("save", async function (next) {
    if(!this.isModified("password")) return next()
    
        this.password = await bcrypt.hash(this.password, 12)
    next()
})

userSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password, this.password)
}

userSchema.methods.generateAccessToken= function(){
    jwt.sign(
       {
         _id : this._id,
        email: this.email,
        userName : this.userName,
        fullName : this.fullName
       },
       process.env.ACCESS_TOKEN_SECRET,
       {
        expiresIn: process.env.ACCESS_TOKEN_EXPIRY
       }
    )
}

userSchema.methods.generateRefreshToken = function(){
    wt.sign(
       {
         _id : this._id,
       },
       process.env.REFRESH_TOKEN_SECRET,
       {
        expiresIn: process.env.REFRESH_TOKEN_EXPIRY
       }
    )
}

export const User = mongoose.model("User", userSchema)