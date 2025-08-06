import mongoose from "mongoose";

export const mongoDB = async () => {
    try{
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`mongoose connected: ${conn.connection.host}`);
    }catch(error){
        console.log("mongodb connection error",error)
    }
};
