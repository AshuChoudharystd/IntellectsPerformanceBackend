import express from 'express';
const router = express.Router();
import userRouter from './userRoute/userRouter.js';
import performanceRouter from './performanceRoute/performanceRouter.js';
router.get("/", (req, res) => {
    res.json("Hello, World!, from inner index.ts");
});
router.use('/user', userRouter);
router.use('/performance', performanceRouter);
export default router;
//# sourceMappingURL=index.js.map