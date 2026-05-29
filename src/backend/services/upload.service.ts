import fs from 'fs-extra';
import path from 'path';

const UPLOAD_DIR = path.join(process.cwd(), 'uploads');

// Ensure upload directory exists
export const ensureUploadDir = async (): Promise<void> => {
	await fs.ensureDir(UPLOAD_DIR);
};

export interface UploadedFile {
	filename: string;
	size: number;
	mimetype: string;
	url: string;
}

export const uploadFile = async (file: Express.Multer.File): Promise<UploadedFile> => {
	if (!file) {
		throw new Error('Không có tệp được tải lên');
	}

	// Validate file type
	const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
	if (!allowedMimes.includes(file.mimetype)) {
		throw new Error('Chỉ chấp nhận file ảnh (JPEG, PNG, GIF, WebP)');
	}

	// Validate file size (max 5MB)
	if (file.size > 5 * 1024 * 1024) {
		throw new Error('Kích thước tệp không được vượt quá 5MB');
	}

	try {
		// Generate unique filename
		const timestamp = Date.now();
		const random = Math.random().toString(36).substring(7);
		const ext = path.extname(file.originalname);
		const filename = `${timestamp}-${random}${ext}`;

		// Save file
		const filepath = path.join(UPLOAD_DIR, filename);
		await fs.writeFile(filepath, file.buffer);

		// Return file info with URL path
		const url = `/uploads/${filename}`;
		return {
			filename,
			size: file.size,
			mimetype: file.mimetype,
			url,
		};
	} catch (error) {
		throw new Error(`Lỗi khi tải tệp lên: ${error instanceof Error ? error.message : 'Unknown'}`);
	}
};

export const deleteFile = async (filename: string): Promise<void> => {
	try {
		const filepath = path.join(UPLOAD_DIR, filename);
		await fs.remove(filepath);
	} catch (error) {
		throw new Error(`Lỗi khi xóa tệp: ${error instanceof Error ? error.message : 'Unknown'}`);
	}
};
