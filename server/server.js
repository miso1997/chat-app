import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import { mongoDB } from "./src/lib/db.js"
import authRoutes from "./src/routes/authRoutes.js"
import messageRoutes from "./src/routes/message.route.js"
dotenv.config()
import  cookieparser from "cookie-parser"
const app = express ()
const PORT= process.env.PORT

app.use(cors({
    origin: "http://localhost:5173",
    credentials:true}
))
app.use(cookieparser())
app.use(express.json())
app.use("/api/auth", authRoutes)
app.use("/api/message", messageRoutes)

app.listen(PORT,()=>{
    console.log(`server running on http://localhost:${PORT}`)
    console.log("NODE_ENV is", process.env.NODE_ENV);

    mongoDB()
})