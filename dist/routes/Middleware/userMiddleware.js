import express, {} from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../../models/userModel.js";
dotenv.config();
const jwtSecret = process.env.JWT_SECRET;
export const authenticateToken = (req, res, next) => {
    try {
        const token = req.headers["authorization"];
        if (!token) {
            res.status(401).json({ message: "Access TokenMissing" });
            return;
        }
        jwt.verify(token, jwtSecret, (err, user) => {
            if (err) {
                res.status(403).json({ message: "Invalid Access Token" });
                return;
            }
            req.user = user;
            next();
        });
    }
    catch (error) {
        // Handle specific JWT errors
        if (error instanceof jwt.TokenExpiredError) {
            res.status(401).json({ message: "Access token expired" });
            return;
        }
        if (error instanceof jwt.JsonWebTokenError) {
            res.status(403).json({ message: "Invalid access token" });
            return;
        }
        // Handle other server errors
        res.status(500).json({ message: "Internal server error" });
        return;
    }
};
//# sourceMappingURL=userMiddleware.js.map