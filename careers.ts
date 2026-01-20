import express from 'express';
import { prisma } from '../index';
import upload from '../middleware/upload';

const router = express.Router();

router.post('/', upload.single('resume'), async (req, res) => {
    try {
        const { name, email, phone, qualification, experience, position } = req.body;
        const resumeUrl = req.file ? `/uploads/resumes/${req.file.filename}` : '';

        const application = await prisma.jobApplication.create({
            data: { name, email, phone, qualification, experience, position, resumeUrl }
        });
        res.status(201).json({ success: true, data: application });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

export default router;
