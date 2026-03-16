import express from 'express';
import "dotenv/config";
import authRoutes from './routes/authRoutes.js';
import { connectDB } from './libs/db.js';
import bookRoutes from './routes/bookRoutes.js';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

// ✅ BODY PARSERS FIRST
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

// ✅ ROUTES AFTER
app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);  
    connectDB(process.env.MONGO_URL);
});
