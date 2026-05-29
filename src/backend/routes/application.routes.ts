import { Router, Request, Response } from 'express';
import { getApplicationsByUserId, saveApplicationsBatch, deleteApplication } from '../services/application.service';
import type { BatchApplicationPayload } from '../types/student';

const router = Router();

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

// GET /api/applications/me - Get current user's applications
router.get('/me', async (req: Request, res: Response) => {
	try {
		const user_id = extractUserId(req);
		const applications = await getApplicationsByUserId(user_id);

		res.json({
			success: true,
			message: 'Lấy danh sách nguyện vọng thành công',
			data: applications,
		});
	} catch (error) {
		console.error('Error in GET /applications/me:', error);
		const statusCode = (error as any).statusCode || 500;
		res.status(statusCode).json({
			success: false,
			message: error instanceof Error ? error.message : 'Lỗi server',
		});
	}
});

// POST /api/applications - Save batch applications (with transaction)
router.post('/', async (req: Request, res: Response) => {
	try {
		const user_id = extractUserId(req);
		const payload: BatchApplicationPayload = req.body;

		if (!payload.applications || !Array.isArray(payload.applications)) {
			return res.status(400).json({
				success: false,
				message: 'Dữ liệu nguyện vọng không hợp lệ',
			});
		}

		const saved = await saveApplicationsBatch(user_id, payload.applications);

		res.json({
			success: true,
			message: 'Lưu nguyện vọng thành công',
			data: saved,
		});
	} catch (error) {
		console.error('Error in POST /applications:', error);
		const statusCode = (error as any).statusCode || 500;
		res.status(statusCode).json({
			success: false,
			message: error instanceof Error ? error.message : 'Lỗi server',
		});
	}
});

// DELETE /api/applications/:id - Delete single application
router.delete('/:id', async (req: Request, res: Response) => {
	try {
		const user_id = extractUserId(req);
		const app_id = parseInt(req.params.id, 10);

		if (isNaN(app_id)) {
			return res.status(400).json({
				success: false,
				message: 'ID nguyện vọng không hợp lệ',
			});
		}

		await deleteApplication(app_id, user_id);

		res.json({
			success: true,
			message: 'Xóa nguyện vọng thành công',
			data: null,
		});
	} catch (error) {
		console.error('Error in DELETE /applications/:id:', error);
		const statusCode = (error as any).statusCode || 500;
		res.status(statusCode).json({
			success: false,
			message: error instanceof Error ? error.message : 'Lỗi server',
		});
	}
});

export default router;
