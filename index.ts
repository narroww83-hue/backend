import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { PrismaClient } from '@prisma/client';
import inquiryRoutes from './api/inquiry';
import careerRoutes from './api/careers';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Routes
app.use('/api/inquiry', inquiryRoutes);
app.use('/api/careers', careerRoutes);

app.get('/', (req, res) => {
    res.send('CNS World School Backend API is running');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

export { prisma };
