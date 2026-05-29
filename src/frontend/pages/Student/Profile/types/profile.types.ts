export interface PersonalInfo {
  fullName: string;
  dateOfBirth: string;
  gender: string;

  cccd: string;
  phone: string;

  address: string;

  priorityObject?: string;
}

export interface HighSchoolInfo {
  grade10School: string;
  grade11School: string;
  grade12School: string;
}

export interface ScoreInfo {
  subject1: number;
  subject2: number;
  subject3: number;

  totalScore?: number;
  admissionScore?: number;
}

export interface DocumentInfo {
  avatar?: string;

  cccdFront?: string;
  cccdBack?: string;
}

export interface StudentProfile
  extends PersonalInfo,
    HighSchoolInfo,
    ScoreInfo,
    DocumentInfo {
  id?: number;

  status?: 'DRAFT' | 'PENDING' | 'APPROVED' | 'REJECTED';
}