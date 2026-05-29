import { RowDataPacket, ResultSetHeader } from 'mysql2';
import { dbPool } from '../config/database';
import type { ApplicationRecord, ApplicationPayload } from '../types/student';

export const getApplicationsByUserId = async (user_id: number): Promise<ApplicationRecord[]> => {
	try {
		const [rows] = await dbPool.query<RowDataPacket[]>(
			`SELECT a.* FROM applications a 
			JOIN profiles p ON a.profile_id = p.id 
			WHERE p.user_id = ? 
			ORDER BY a.priority_order ASC`,
			[user_id]
		);
		return rows as ApplicationRecord[];
	} catch (error) {
		throw new Error(`Lỗi khi tìm kiếm nguyện vọng: ${error instanceof Error ? error.message : 'Unknown'}`);
	}
};

export const getApplicationById = async (id: number): Promise<ApplicationRecord | null> => {
	try {
		const [rows] = await dbPool.query<RowDataPacket[]>(
			'SELECT * FROM applications WHERE id = ? LIMIT 1',
			[id]
		);
		return (rows[0] as ApplicationRecord) || null;
	} catch (error) {
		throw new Error(`Lỗi khi tìm kiếm nguyện vọng: ${error instanceof Error ? error.message : 'Unknown'}`);
	}
};

export const saveApplicationsBatch = async (
	user_id: number,
	applications: ApplicationPayload[]
): Promise<ApplicationRecord[]> => {
	const connection = await dbPool.getConnection();

	try {
		await connection.beginTransaction();

		// Get profile_id from user_id
		const [profiles] = await connection.query<RowDataPacket[]>(
			'SELECT id FROM profiles WHERE user_id = ? LIMIT 1',
			[user_id]
		);

		if (profiles.length === 0) {
			throw new Error('Hồ sơ không tồn tại');
		}

		const profile_id = profiles[0].id;

		// Delete all existing applications for this profile
		await connection.query<ResultSetHeader>(
			'DELETE FROM applications WHERE profile_id = ?',
			[profile_id]
		);

		// Insert new applications
		for (let i = 0; i < applications.length; i++) {
			const app = applications[i];
			await connection.query<ResultSetHeader>(
				`INSERT INTO applications (profile_id, university_id, major_id, combination_id, priority_order) 
				VALUES (?, ?, ?, ?, ?)`,
				[profile_id, app.university_id, app.major_id, app.combination_id, app.priority_order]
			);
		}

		await connection.commit();

		// Fetch and return all saved applications
		const [savedApps] = await connection.query<RowDataPacket[]>(
			'SELECT * FROM applications WHERE profile_id = ? ORDER BY priority_order ASC',
			[profile_id]
		);

		return savedApps as ApplicationRecord[];
	} catch (error) {
		await connection.rollback();
		if (error instanceof Error && error.message.includes('Duplicate entry')) {
			throw new Error('Lỗi: Nguyện vọng trùng lặp hoặc thứ tự ưu tiên trùng');
		}
		throw error;
	} finally {
		connection.release();
	}
};

export const deleteApplication = async (id: number, user_id: number): Promise<void> => {
	try {
		// Verify the application belongs to the user
		const [rows] = await dbPool.query<RowDataPacket[]>(
			`SELECT a.id FROM applications a 
			JOIN profiles p ON a.profile_id = p.id 
			WHERE a.id = ? AND p.user_id = ? LIMIT 1`,
			[id, user_id]
		);

		if (rows.length === 0) {
			throw new Error('Nguyện vọng không tồn tại hoặc không có quyền truy cập');
		}

		await dbPool.query<ResultSetHeader>('DELETE FROM applications WHERE id = ?', [id]);
	} catch (error) {
		throw new Error(`Lỗi khi xóa nguyện vọng: ${error instanceof Error ? error.message : 'Unknown'}`);
	}
};
