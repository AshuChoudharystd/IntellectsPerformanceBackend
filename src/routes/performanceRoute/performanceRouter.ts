import express from 'express';
import { authenticateToken } from '../Middleware/userMiddleware.js';
import Performance from '../../models/performanceModel.js';
import User from '../../models/userModel.js';

interface AuthenticatedRequest extends express.Request {
    user?: { id: string };
}
const performanceRouter = express.Router();
performanceRouter.use(express.json());

performanceRouter.post('/addPerformance', authenticateToken, async (req: AuthenticatedRequest, res) => {
    try {
        const { type, description, duration,date,score } = req.body;
        const userId = req.user?.id;

        // Check for required fields
        if (!userId || !type || !description || duration === undefined) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        // Create the new activity object
        const newActivity = {
            type,
            description,
            duration,
            date,
            score
        };

        // Find the user's performance document and add the new activity to the Activities array
        const updatedPerformance = await Performance.findOneAndUpdate(
            { userId: userId },
            { 
                $inc: { points: score }, // Use $inc to increment the points field
                $push: { Activities: newActivity } // Use $push to add a new activity to the array
            },
            { 
                new: true, // Return the updated document
                upsert: true // Create the document if it doesn't exist
            }
        );

        return res.status(200).json({ 
            message: "Performance updated successfully", 
            performance: updatedPerformance 
        });
    } catch (error) {
        console.error(error); // Log the full error for debugging
        return res.status(500).json({ 
            message: "Internal Server Error", 
            error: "An unexpected error occurred." 
        });
    }
});


performanceRouter.get('/getPerformance', authenticateToken, async (req:AuthenticatedRequest, res) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            res.status(400).json({ message: "userId is missing" });
            return;
        }
        const performances = await Performance.find({ userId: userId });
        res.status(200).json({ message: "Performance fetched successfully", performances: performances });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error });
        return;
    }
});

performanceRouter.get("/leaderboard", async (req, res) => {
    try {
        const performances = await Performance.find({}).populate('userId', 'name');
        if (!performances.length) {
            return res.status(404).json({ message: "No performances found" });
        }
        // Sort performances by points in descending order
        const sortedPerformances = performances.sort((a, b) => (b.points || 0) - (a.points || 0));
        const leaderboard = sortedPerformances.map((performance) => ({
            userId: (performance.userId as any)._id,
            username: (performance.userId as any).name,
            points: performance.points || 0
        }));
        res.status(200).json({ message: "Leaderboard fetched successfully", leaderboard });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error });
        return;
    }
});

export default performanceRouter;