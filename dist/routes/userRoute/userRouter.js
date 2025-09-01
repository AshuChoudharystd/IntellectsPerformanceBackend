import express from "express";
import User from "../../models/userModel.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const jwtSecret = process.env.JWT_SECRET;
const userRouter = express();
userRouter.use(express.json());
userRouter.use(express.Router());
userRouter.post("/login", async (req, res) => {
    try {
        const body = req.body;
        if (!body) {
            res.status(400).json({ message: "Body is missing" });
            return;
        }
        const { email, password } = body;
        if (!email || !password) {
            res.status(400).json({ message: "Email or Password is missing" });
            return;
        }
        const user = await User.findOne({
            email: email,
            password: password,
        });
        if (!user) {
            res.status(400).json({ message: "Invalid Credentials" });
            return;
        }
        const token = jwt.sign({ id: user._id }, jwtSecret);
        res.status(200).json({ message: "Login Successful", token: token });
    }
    catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error });
        return;
    }
});
userRouter.post("/signup", async (req, res) => {
    try {
        const body = req.body;
        if (!body) {
            res.status(400).json({ message: "Body is missing" });
            return;
        }
        const { name, email, password } = body;
        if (!name || !email || !password) {
            res.status(400).json({ message: "Name, Email or Password is missing" });
            return;
        }
        const existingUser = await User.findOne({ email: email });
        if (existingUser) {
            res.status(400).json({ message: "User already exists" });
            return;
        }
        const user = new User({ name, email, password });
        await user.save();
        const token = jwt.sign({ id: user._id }, jwtSecret);
        res.status(201).json({ message: "Signup Successful", token: token });
    }
    catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error });
        return;
    }
});
export default userRouter;
//# sourceMappingURL=userRouter.js.map