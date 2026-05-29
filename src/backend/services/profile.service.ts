import { RowDataPacket, ResultSetHeader } from 'mysql2';
import { dbPool } from '../config/database';
import type { ProfileRecord, UpdateProfilePayload, HighSchoolInfo } from '../types/student';

export const getProfileByUserId = async (user_id: number): Promise<ProfileRecord | null> => {
	try {
		const [rows] = await dbPool.query<RowDataPacket[]>(
			'SELECT * FROM profiles WHERE user_id = ? LIMIT 1',
			[user_id]
		);
		return (rows[0] as ProfileRecord) || null;
	} catch (error) {
		throw new Error(`Lỗi khi tìm kiếm hồ sơ: ${error instanceof Error ? error.message : 'Unknown'}`);
	}
};

export const updateProfile = async (user_id: number, data: UpdateProfilePayload): Promise<ProfileRecord> => {
	const profile = await getProfileByUserId(user_id);

	if (!profile) {
		throw new Error('Hồ sơ không tồn tại');
	}

	// Check if profile is locked (PENDING or APPROVED)
	if (profile.status === 'PENDING' || profile.status === 'APPROVED') {
		const error = new Error('Không thể sửa hồ sơ khi đã nộp');
		(error as any).statusCode = 403;
		throw error;
	}

	const fields: string[] = [];
	const values: any[] = [];

	if (data.full_name !== undefined) {
		fields.push('full_name = ?');
		values.push(data.full_name);
	}
	if (data.dob !== undefined) {
		fields.push('dob = ?');
		values.push(data.dob);
	}
	if (data.gender !== undefined) {
		fields.push('gender = ?');
		values.push(data.gender);
	}
	if (data.ethnicity !== undefined) {
		fields.push('ethnicity = ?');
		values.push(data.ethnicity);
	}
	if (data.religion !== undefined) {
		fields.push('religion = ?');
		values.push(data.religion);
	}
	if (data.pob !== undefined) {
		fields.push('pob = ?');
		values.push(data.pob);
	}
	if (data.phone !== undefined) {
		fields.push('phone = ?');
		values.push(data.phone);
	}
	if (data.cccd_number !== undefined) {
		fields.push('cccd_number = ?');
		values.push(data.cccd_number);
	}
	if (data.permanent_address !== undefined) {
		fields.push('permanent_address = ?');
		values.push(data.permanent_address);
	}
	if (data.high_school_info !== undefined) {
		fields.push('high_school_info = ?');
		values.push(JSON.stringify(data.high_school_info));
	}
	if (data.priority_area !== undefined) {
		fields.push('priority_area = ?');
		values.push(data.priority_area);
	}
	if (data.priority_object !== undefined) {
		fields.push('priority_object = ?');
		values.push(data.priority_object);
	}
	if (data.cccd_front_url !== undefined) {
		fields.push('cccd_front_url = ?');
		values.push(data.cccd_front_url);
	}
	if (data.cccd_back_url !== undefined) {
		fields.push('cccd_back_url = ?');
		values.push(data.cccd_back_url);
	}
	if (data.avatar_url !== undefined) {
		fields.push('avatar_url = ?');
		values.push(data.avatar_url);
	}
	if (data.score_subject_1 !== undefined) {
		fields.push('score_subject_1 = ?');
		values.push(data.score_subject_1);
	}
	if (data.score_subject_2 !== undefined) {
		fields.push('score_subject_2 = ?');
		values.push(data.score_subject_2);
	}
	if (data.score_subject_3 !== undefined) {
		fields.push('score_subject_3 = ?');
		values.push(data.score_subject_3);
	}

	// Calculate total_score and priority_score if all subjects are provided
	if (data.score_subject_1 !== undefined || data.score_subject_2 !== undefined || data.score_subject_3 !== undefined) {
		const s1 = data.score_subject_1 ?? profile.score_subject_1 ?? 0;
		const s2 = data.score_subject_2 ?? profile.score_subject_2 ?? 0;
		const s3 = data.score_subject_3 ?? profile.score_subject_3 ?? 0;
		const total = s1 + s2 + s3;

		fields.push('total_score = ?');
		values.push(total);

		// Calculate priority_score if total >= 22.5
		if (total >= 22.5) {
			const kv_bonus = getKVBonus(profile.priority_area);
			const ut_bonus = getUTBonus(profile.priority_object);
			const priority = ((30 - total) / 7.5) * (kv_bonus + ut_bonus);

			fields.push('priority_score = ?');
			values.push(Number(priority.toFixed(2)));

			fields.push('final_score = ?');
			values.push(Number((total + priority).toFixed(2)));
		}
	}

	if (fields.length === 0) {
		return profile;
	}

	values.push(profile.id);

	const query = `UPDATE profiles SET ${fields.join(', ')} WHERE id = ?`;
	await dbPool.query<ResultSetHeader>(query, values);

	const updated = await getProfileByUserId(user_id);
	if (!updated) {
		throw new Error('Lỗi khi cập nhật hồ sơ');
	}

	return updated;
};

export const submitProfile = async (user_id: number): Promise<ProfileRecord> => {
	const profile = await getProfileByUserId(user_id);

	if (!profile) {
		throw new Error('Hồ sơ không tồn tại');
	}

	if (profile.status === 'PENDING' || profile.status === 'APPROVED') {
		const error = new Error('Không thể nộp hồ sơ khi đã nộp');
		(error as any).statusCode = 403;
		throw error;
	}

	// Strict validation
	const errors: string[] = [];

	if (!profile.full_name) errors.push('Thiếu họ tên');
	if (!profile.dob) errors.push('Thiếu ngày sinh');
	if (!profile.phone) errors.push('Thiếu số điện thoại');
	if (!profile.cccd_number) errors.push('Thiếu số CCCD');
	if (!profile.permanent_address) errors.push('Thiếu địa chỉ thường trú');
	if (!profile.high_school_info) errors.push('Thiếu thông tin trường THPT');
	if (!profile.gender) errors.push('Thiếu giới tính');
	if (!profile.priority_area) errors.push('Thiếu điểm ưu tiên khu vực');
	if (!profile.priority_object) errors.push('Thiếu điểm ưu tiên đối tượng');

	// Check scores
	if (profile.score_subject_1 === null) errors.push('Thiếu điểm môn 1');
	if (profile.score_subject_2 === null) errors.push('Thiếu điểm môn 2');
	if (profile.score_subject_3 === null) errors.push('Thiếu điểm môn 3');

	// Check images
	if (!profile.avatar_url) errors.push('Thiếu ảnh chân dung');
	if (!profile.cccd_front_url) errors.push('Thiếu ảnh CCCD mặt trước');
	if (!profile.cccd_back_url) errors.push('Thiếu ảnh CCCD mặt sau');

	// Check if has at least 1 application
	const [apps] = await dbPool.query<RowDataPacket[]>(
		'SELECT COUNT(*) as count FROM applications WHERE profile_id = ?',
		[profile.id]
	);
	if ((apps[0]?.count || 0) === 0) {
		errors.push('Phải có ít nhất 1 nguyện vọng');
	}

	if (errors.length > 0) {
		const error = new Error(errors.join(', '));
		(error as any).statusCode = 400;
		throw error;
	}

	// Update status to PENDING
	await dbPool.query<ResultSetHeader>(
		'UPDATE profiles SET status = ?, updated_at = NOW() WHERE id = ?',
		['PENDING', profile.id]
	);

	const updated = await getProfileByUserId(user_id);
	if (!updated) {
		throw new Error('Lỗi khi nộp hồ sơ');
	}

	return updated;
};

const getKVBonus = (area: string | null): number => {
	switch (area) {
		case 'KV1':
			return 0.75;
		case 'KV2-NT':
			return 0.5;
		case 'KV2':
			return 0.25;
		default:
			return 0;
	}
};

const getUTBonus = (object: string | null): number => {
	switch (object) {
		case 'UT1':
			return 2.0;
		case 'UT2':
			return 1.0;
		default:
			return 0;
	}
};
