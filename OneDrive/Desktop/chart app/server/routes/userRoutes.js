/*import express from "express";
import { checkAuth, updateProfile } from "../controllers/UserController.js";

const userRouter = express.Router();

userRouter.post("/signup", signup);
userRouter.post("/login", login);
userRouter.put("/update-profile", protectRoute, updateProfile);
userRouter.put("/check", protectRoute, checkAuth);
export default userRouter;*/
import express from "express";
import { checkAuth, updateProfile, signup, login } from "../controllers/UserController.js";
import { protectRoute } from "../middelware/auth.js"; // adjust path if needed

const userRouter = express.Router();

userRouter.post("/signup", signup);
userRouter.post("/login", login);
userRouter.put("/update-profile", protectRoute, updateProfile);
userRouter.put("/check", protectRoute, checkAuth);

export default userRouter;
