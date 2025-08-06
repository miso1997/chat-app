import express from 'express'
const router = express.Router()
import { signup, login, logout, updateprofile ,checkauth} from "../controllers/auth.controller.js"
import { protectRoute } from '../middleware/auth.middleware.js'


router.post("/signup", signup)

router.post("/login", login)

router.post("/logout", logout)

router.put("/update-profile", protectRoute, updateprofile)

router.get("/check", protectRoute, checkauth)

export default router