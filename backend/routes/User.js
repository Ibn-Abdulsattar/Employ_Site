import express from "express";
import wrapAsync from "../utils/wrapAsync.js";
import { logout, signin, signup } from "../controllers/User.js";
import auth from "../middleware/auth.js"; // <-- import middleware
const router = express.Router();

// These routes wrap plain async controllers exactly once
router.post("/signup", wrapAsync(signup));
router.post("/signin", wrapAsync(signin));
router.post("/logout", auth, wrapAsync(logout));

export default router;
