import express from 'express';
import { prisma } from '../index';

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const { name, email, phone, message, subject } = req.body;
        const inquiry = await prisma.inquiry.create({
            data: { name, email, phone, message, subject }
        });
        res.status(201).json({ success: true, data: inquiry });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

export default router;
