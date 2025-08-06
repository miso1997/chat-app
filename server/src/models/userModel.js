import mongoose from "mongoose"

const users = new mongoose.Schema(
    {
        email:{
            type:String,
            unique:true,
            required:true
        },
        fullname:{
            type:String,
            required:true
        },
        password:{
            type:String,
            minlength:6,
            required:true
        },
        profilepic:{
            type: String,
            default: ""
        }
    },
    {timestamps:true}
)
const User = mongoose.model("User",users)
export default User