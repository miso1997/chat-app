import jwt from "jsonwebtoken"
import User from "../models/userModel.js"

export const protectRoute = async (req, res, next) => {
    console.log("DEBUG: Cookies received:", req.cookies);

    try {
        const token = req.cookies?.jwt;  // ✅ Correct way to access the cookie

        if (!token) {
            return res.status(401).json({ message: "Unauthorized - No Token provided" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (!decoded) {
            return res.status(401).json({ message: "Unauthorized - Invalid Token" });
        }

        const user = await User.findById(decoded.userid).select("-password"); // ✅ Capital 'U'

        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }

        req.user = user;  // ✅ Assign the user to req.user
        next();           // ✅ Move to the next middleware
    } catch (error) {
        console.log("Error in the protectedRoute middleware:", error.message);
        return res.status(500).json({ message: "Server Error" });
    }
};
