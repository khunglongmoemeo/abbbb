export type ApplicationStatus = 'DRAFT' | 'PENDING' | 'APPROVED' | 'REJECTED';
export type PriorityArea = 'KV1' | 'KV2-NT' | 'KV2' | 'KV3';
export type PriorityObject = 'UT1' | 'UT2';

export interface HighSchoolInfoByYear {
	province: string;
	district: string;
	school_name: string;
}

export interface HighSchoolInfo {
	class_10: HighSchoolInfoByYear;
	class_11: HighSchoolInfoByYear;
	class_12: HighSchoolInfoByYear;
}

export interface ProfileRecord {
	id: number;
	user_id: number;
	full_name: string | null;
	dob: string | null;
	gender: 'MALE' | 'FEMALE' | 'OTHER' | null;
	ethnicity: string | null;
	religion: string | null;
	pob: string | null;
	phone: string | null;
	cccd_number: string | null;
	permanent_address: string | null;
	high_school_info: string | null; // JSON string
	priority_area: PriorityArea | null;
	priority_object: PriorityObject | null;
	cccd_front_url: string | null;
	cccd_back_url: string | null;
	avatar_url: string | null;
	score_subject_1: number | null;
	score_subject_2: number | null;
	score_subject_3: number | null;
	total_score: number | null;
	priority_score: number | null;
	final_score: number | null;
	status: ApplicationStatus;
	reject_reason: string | null;
	created_at: string;
	updated_at: string;
}

export interface ApplicationRecord {
	id: number;
	profile_id: number;
	university_id: number;
	major_id: number;
	combination_id: number;
	priority_order: number;
	created_at: string;
}

export interface UpdateProfilePayload {
	full_name?: string;
	dob?: string;
	gender?: 'MALE' | 'FEMALE' | 'OTHER';
	ethnicity?: string;
	religion?: string;
	pob?: string;
	phone?: string;
	cccd_number?: string;
	permanent_address?: string;
	high_school_info?: HighSchoolInfo;
	priority_area?: PriorityArea;
	priority_object?: PriorityObject;
	cccd_front_url?: string;
	cccd_back_url?: string;
	avatar_url?: string;
	score_subject_1?: number;
	score_subject_2?: number;
	score_subject_3?: number;
}

export interface ApplicationPayload {
	university_id: number;
	major_id: number;
	combination_id: number;
	priority_order: number;
}

export interface BatchApplicationPayload {
	applications: ApplicationPayload[];
}
