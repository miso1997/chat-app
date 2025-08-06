import { generateToken } from "../lib/utils.js";
import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

export const signup = async (req, res) => {
  try {
    const { fullname, email, password } = req.body;
    console.log("Incoming data:", fullname, email, password);

    if (!fullname || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters long" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Please use a different email address" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      fullname,
      email,
      password: hashedPassword,
    });

    await newUser.save();
    generateToken(newUser._id, res);

    return res.status(201).json({
      id: newUser._id,
      fullname: newUser.fullname,
      email: newUser.email,
      profilepic: newUser.profilepic,
    });
  } catch (error) {
    console.error("Error in signup controller:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ message: "Invalid Credentials" })
    }
    const ispassword = await bcrypt.compare(password,user.password)
    if (!ispassword) {
      return res.status(400).json(
        { message: "Invalid credentials" }
      )
    }
    generateToken(user._id,res)
    res.status(200).json({_id:user._id,
      fullname:user.fullname,
      email:user.email,
      profilepic:user.profilepic
    })
  } catch (error) {
      console.log("Error in the  login controller", error.message)
      res.status(500).json({message:"Internal server Error"})
  }
}

export const logout = (req, res) => {
  try {
    res.cookie("jwt","",{maxAge:0})
    res.status(200).json({message: "Logged out successfully"})
  } catch (error) {
    console.log("Error in the logout credentials",error.message)
    res.status(500).json({message:"Internal Server Error"})
  }
}

export const updateprofile=async(req,res)=>{
  try {
    const {profilepic} =req.body
    const userid= req.User._id
    if (!profilepic) {
      return res.status(400).json({message:"Profile Pic is required"})
    }
    const updateprofile = await cloudinary.uploader.upload(profilepic)
    const updateuser = await user.findByIdAndUpdate(userid,{profilepic:uploadResponse.secure_url},{new:true})
      return res.status(200).json(updateuser)
    
  } catch (error) {
    console.log("Error in updated user ",error.message)
    return res.status(500).json({message:"Internal Server Error"})

  }
}

export const checkauth = async (req, res) => {
  try {
    res.status(200).json(req.user)
    console.log("req.user in checkauth:", req.user);
  } catch (error) {
    console.log("Error in the CheckAuth Controller", error.message)
    res.status(500).json({ message: "Internal server error" })
  }
}
