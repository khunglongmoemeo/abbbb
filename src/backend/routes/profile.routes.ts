import { Router, Request, Response } from 'express';
import { getProfileByUserId, updateProfile, submitProfile } from '../services/profile.service';
import type { UpdateProfilePayload } from '../types/student';

const router = Router();

// Middleware to extract user_id from request (assuming JWT middleware sets user_id)
const extractUserId = (req: Request): number => {
	const user_id = (req as any).user?.id;
	if (!user_id) {
		const error = new Error('Unauthorized');
		(error as any).statusCode = 401;
		throw error;
	}
	return user_id;
};

// GET /api/profile/me - Get current user's profile
router.get('/me', async (req: Request, res: Response) => {
	try {
		const user_id = extractUserId(req);
		const profile = await getProfileByUserId(user_id);

		if (!profile) {
			return res.status(404).json({
				success: false,
				message: 'Hồ sơ không tồn tại',
			});
		}

		// Parse high_school_info JSON if exists
		const profileData = {
			...profile,
			high_school_info: profile.high_school_info ? JSON.parse(profile.high_school_info) : null,
		};

		res.json({
			success: true,
			message: 'Lấy hồ sơ thành công',
			data: profileData,
		});
	} catch (error) {
		console.error('Error in GET /profile/me:', error);
		const statusCode = (error as any).statusCode || 500;
		res.status(statusCode).json({
			success: false,
			message: error instanceof Error ? error.message : 'Lỗi server',
		});
	}
});

// POST /api/profile - Update profile
router.post('/', async (req: Request, res: Response) => {
	try {
		const user_id = extractUserId(req);
		const data: UpdateProfilePayload = req.body;

		const updated = await updateProfile(user_id, data);

		// Parse high_school_info JSON if exists
		const profileData = {
			...updated,
			high_school_info: updated.high_school_info ? JSON.parse(updated.high_school_info) : null,
		};

		res.json({
			success: true,
			message: 'Cập nhật hồ sơ thành công',
			data: profileData,
		});
	} catch (error) {
		console.error('Error in POST /profile:', error);
		const statusCode = (error as any).statusCode || 500;
		res.status(statusCode).json({
			success: false,
			message: error instanceof Error ? error.message : 'Lỗi server',
		});
	}
});

// PUT /api/profile/submit - Submit profile
router.put('/submit', async (req: Request, res: Response) => {
	try {
		const user_id = extractUserId(req);
		const submitted = await submitProfile(user_id);

		// Parse high_school_info JSON if exists
		const profileData = {
			...submitted,
			high_school_info: submitted.high_school_info ? JSON.parse(submitted.high_school_info) : null,
		};

		res.json({
			success: true,
			message: 'Nộp hồ sơ thành công',
			data: profileData,
		});
	} catch (error) {
		console.error('Error in PUT /profile/submit:', error);
		const statusCode = (error as any).statusCode || 500;
		res.status(statusCode).json({
			success: false,
			message: error instanceof Error ? error.message : 'Lỗi server',
		});
	}
});

export default router;
