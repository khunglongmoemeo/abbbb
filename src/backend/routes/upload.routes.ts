import { Router, Request, Response } from 'express';
import multer from 'multer';
import { uploadFile, ensureUploadDir } from '../services/upload.service';

const router = Router();

// Configure multer to handle file uploads
const upload = multer({
	storage: multer.memoryStorage(),
	limits: {
		fileSize: 5 * 1024 * 1024, // 5MB
	},
});

// Middleware to extract user_id from request
const extractUserId = (req: Request): number => {
	const user_id = (req as any).user?.id;
	if (!user_id) {
		const error = new Error('Unauthorized');
		(error as any).statusCode = 401;
		throw error;
	}
	return user_id;
};

// POST /api/upload - Upload image file
router.post('/', upload.single('file'), async (req: Request, res: Response) => {
	try {
		// Verify user is authenticated
		extractUserId(req);

		if (!req.file) {
			return res.status(400).json({
				success: false,
				message: 'Không có tệp được tải lên',
			});
		}

		// Ensure upload directory exists
		await ensureUploadDir();

		const uploaded = await uploadFile(req.file);

		res.json({
			success: true,
			message: 'Tải tệp lên thành công',
			data: uploaded,
		});
	} catch (error) {
		console.error('Error in POST /upload:', error);
		const statusCode = (error as any).statusCode || 500;
		res.status(statusCode).json({
			success: false,
			message: error instanceof Error ? error.message : 'Lỗi server',
		});
	}
});

export default router;
