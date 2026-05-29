
USE student_management;

SET FOREIGN_KEY_CHECKS = 0; 
DROP TABLE IF EXISTS email_logs; 
DROP TABLE IF EXISTS applications; 
DROP TABLE IF EXISTS profiles;
 DROP TABLE IF EXISTS major_combinations; 
 DROP TABLE IF EXISTS combinations; 
 DROP TABLE IF EXISTS majors;
  DROP TABLE IF EXISTS universities; 
  SET FOREIGN_KEY_CHECKS = 1;
/* =====================================
   1. DANH MỤC TRƯỜNG ĐẠI HỌC
===================================== */
CREATE TABLE universities (
    id INT AUTO_INCREMENT PRIMARY KEY,

    code VARCHAR(10) NOT NULL UNIQUE,

    name VARCHAR(255) NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE = InnoDB
DEFAULT CHARSET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


/* =====================================
   2. DANH MỤC NGÀNH THEO TỪNG TRƯỜNG
===================================== */
CREATE TABLE majors (
    id INT AUTO_INCREMENT PRIMARY KEY,

    university_id INT NOT NULL,

    code VARCHAR(20) NOT NULL,

    name VARCHAR(255) NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_majors_university
        FOREIGN KEY (university_id)
        REFERENCES universities(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    -- Một trường không được có 2 ngành trùng mã
    UNIQUE (university_id, code)
) ENGINE = InnoDB
DEFAULT CHARSET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


/* =====================================
   3. DANH MỤC TỔ HỢP XÉT TUYỂN
===================================== */
CREATE TABLE combinations (
    id INT AUTO_INCREMENT PRIMARY KEY,

    code VARCHAR(5) NOT NULL UNIQUE,

    subject_names VARCHAR(255) NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE = InnoDB
DEFAULT CHARSET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


/* =====================================
   4. BẢNG CẤU HÌNH NGÀNH - TỔ HỢP
===================================== */
CREATE TABLE major_combinations (
    major_id INT NOT NULL,

    combination_id INT NOT NULL,

    PRIMARY KEY (major_id, combination_id),

    CONSTRAINT fk_major_combinations_major
        FOREIGN KEY (major_id)
        REFERENCES majors(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_major_combinations_combination
        FOREIGN KEY (combination_id)
        REFERENCES combinations(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) ENGINE = InnoDB
DEFAULT CHARSET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


/* =====================================
   5. HỒ SƠ THÍ SINH
===================================== */
CREATE TABLE profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,

    -- Liên kết user đăng nhập
    user_id INT NOT NULL UNIQUE,

    /* -----------------------------
       THÔNG TIN CÁ NHÂN
    ----------------------------- */
    full_name VARCHAR(100) DEFAULT NULL,

    dob DATE DEFAULT NULL,

    gender ENUM(
        'MALE',
        'FEMALE',
        'OTHER'
    ) DEFAULT NULL,

    ethnicity VARCHAR(50) DEFAULT NULL,

    religion VARCHAR(50) DEFAULT NULL,

    pob VARCHAR(100) DEFAULT NULL,

    phone VARCHAR(20) UNIQUE DEFAULT NULL,

    cccd_number VARCHAR(20) UNIQUE DEFAULT NULL,

    permanent_address TEXT DEFAULT NULL,

    /* -----------------------------
       THÔNG TIN HỌC THPT
    ----------------------------- */
    high_school_info JSON DEFAULT NULL,

    /* -----------------------------
       ĐIỂM ƯU TIÊN
    ----------------------------- */
    priority_area ENUM(
        'KV1',
        'KV2-NT',
        'KV2',
        'KV3'
    ) DEFAULT NULL,

    priority_object ENUM(
        'UT1',
        'UT2'
    ) DEFAULT NULL,

    /* -----------------------------
       FILE UPLOAD
    ----------------------------- */
    cccd_front_url VARCHAR(255) DEFAULT NULL,

    cccd_back_url VARCHAR(255) DEFAULT NULL,

    avatar_url VARCHAR(255) DEFAULT NULL,

    /* -----------------------------
       ĐIỂM XÉT TUYỂN
    ----------------------------- */
    score_subject_1 DECIMAL(4,2) DEFAULT NULL,

    score_subject_2 DECIMAL(4,2) DEFAULT NULL,

    score_subject_3 DECIMAL(4,2) DEFAULT NULL,

    total_score DECIMAL(5,2) DEFAULT NULL,

    priority_score DECIMAL(4,2) DEFAULT NULL,

    final_score DECIMAL(5,2) DEFAULT NULL,

    /* -----------------------------
       TRẠNG THÁI HỒ SƠ
    ----------------------------- */
    status ENUM(
        'DRAFT',
        'PENDING',
        'APPROVED',
        'REJECTED'
    ) DEFAULT 'DRAFT',

    reject_reason TEXT DEFAULT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_profiles_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) ENGINE = InnoDB
DEFAULT CHARSET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


/* =====================================
   6. DANH SÁCH NGUYỆN VỌNG
===================================== */
CREATE TABLE applications (
    id INT AUTO_INCREMENT PRIMARY KEY,

    profile_id INT NOT NULL,

    university_id INT NOT NULL,

    major_id INT NOT NULL,

    combination_id INT NOT NULL,

    -- Thứ tự nguyện vọng
    priority_order INT NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_applications_profile
        FOREIGN KEY (profile_id)
        REFERENCES profiles(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_applications_university
        FOREIGN KEY (university_id)
        REFERENCES universities(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_applications_major
        FOREIGN KEY (major_id)
        REFERENCES majors(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_applications_combination
        FOREIGN KEY (combination_id)
        REFERENCES combinations(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    -- Không cho trùng thứ tự nguyện vọng
    UNIQUE (profile_id, priority_order),

    -- Không cho đăng ký trùng ngành
    UNIQUE (profile_id, university_id, major_id)
) ENGINE = InnoDB
DEFAULT CHARSET = utf8mb4
COLLATE = utf8mb4_unicode_ci;