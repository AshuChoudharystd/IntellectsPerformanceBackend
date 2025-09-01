import express, { type Request, type Response, type NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../../models/userModel.js";
dotenv.config();
const jwtSecret = process.env.JWT_SECRET;

interface AuthenticatedRequest extends Request {
  user?: any;
}

export const authenticateToken = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const token = req.headers["authorization"];
    if (!token) {
      res.status(401).json({ message: "Access TokenMissing" });
      return;
    }
    jwt.verify(token, jwtSecret!, (err: any, user: any) => {
      if (err) {
        res.status(403).json({ message: "Invalid Access Token" });
        return;
      }
      req.user = user;
      next();
    });
  } catch (error) {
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
