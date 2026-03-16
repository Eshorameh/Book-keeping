import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { response } from 'express';

export const protectRoute = async (req, res, next) => { 

   //response = await fetch(`http://localhost:3000/api/books/`,{
       // method: "POST",
       // body: JSON.stringify({
        //    title,
        //    caption
    //}),     headers: {Authorization: `Bearer ${token}`},


    try {
        // Get token from header
        const token = req.header("Authorization")?.replace("Bearer ", "");
        if (!token) {
            return res.status(401).json({ message: "No token, authorization denied" });
        }
        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // find user
        const user = await User.findById(decoded.userId).select("-password");
        if (!user) return res.status(401).json({ message: "User not found, authorization denied" });
        req.user = user;
        next();
    } catch (error) {
        console.error("Auth middleware error:", error.message);
        res.status(401).json({ message: "Token is not valid"});
    }
}

export default protectRoute;