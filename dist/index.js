import express from 'express';
import router from './routes/index.js';
import dotenv from "dotenv";
dotenv.config();
import connectDB from './db.js';
import cors from 'cors';
const app = express();
app.use(express.json());
app.use(express.Router());
const PORT = process.env.PORT || 3000;
app.use(cors({
    origin: "*"
}));
connectDB();
app.get('/', (req, res) => {
    res.json('Hello, World!');
});
app.use('/api/v1', router);
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
//# sourceMappingURL=index.js.map