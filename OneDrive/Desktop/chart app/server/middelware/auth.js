import jwt from "jsonwebtoken";
import User from "../models/User.js"; // Adjust the path if needed

// Middleware to protect routes
export const protectRoute = async (req, res, next) => {
    try {
        const token = req.header("token"); // Fixed typo: "tocken" → "token"

        if (!token) {
            return res.status(401).json({ success: false, message: "Access denied. No token provided." });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.userId).select("-password");

        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        req.user = user; // Attach user to request
        next(); // Proceed to the next middleware or route
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};
