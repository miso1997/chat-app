import Message from "../models/message.model.js";
import User from "../models/userModel.js";

export const getUsersForSidebar = async (req, res) => {
    try {
        const loggedInUser = req.user._id;
        const filteredUsers = (await User.find({ _id: { $ne: loggedInUser } })).select("-password")
        res.status(200).json(filteredUsers)
    } catch (error) {
        console.log("Error in the getUserdForSidebars", error.message)
        return res.status(500).json({ message: "Internal Message Error" })
    }
}

export const getMessages = async (req, res) => {
    try {
        const { id: usertochatid } = req.params
        const myid = req.user._id

        const messages = await Message.find({
            $or: [
                { senderid: myid, receiverid: usertochatid },
                { senderid: usertochatid, receiverid: myid }
            ]
        })
        res.status(200).json({messages})
    } catch (error) {
        console.log("Error in getMessages:", error.message);
        return res.status(500).json({ message: "Failed to fetch messages" });
    }
} 

export const  sendMessage = async(req,res) =>{
    try {
        const {text,image} = req.body;
        const {id : receiverid} = req.params
        const senderid = req.user._id

        let imageUrl;
        if (image){
            const uploadResponse = await cloudinary.uploader.upload(image)
            imageUrl = uploadResponse.secure_url
        }

        const newMessage = new Message({
            senderid,
            receiverid,
            text,
            image: imageUrl
        })

        await newMessage.save()

        // todo : realtime functionality goes here => socket.io
        res.status(201).json(newMessage)
    } catch (error) {
        console.log("Error in the sendMessage controller", error.message)
        res.status(500).json({error: "Internal server error"})
    }
}