-- Create users table
CREATE TABLE IF NOT EXISTS `users` (
    `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
    `username` varchar(50) NOT NULL UNIQUE,
    `email` varchar(255) NOT NULL UNIQUE,
    `password` varchar(255) NOT NULL,
    `first_name` varchar(50) DEFAULT NULL,
    `last_name` varchar(50) DEFAULT NULL,
    `role` enum('student', 'instructor', 'admin') NOT NULL DEFAULT 'student',
    `avatar` varchar(500) DEFAULT NULL,
    `is_active` tinyint(1) NOT NULL DEFAULT 1,
    `last_login` timestamp NULL DEFAULT NULL,
    `remember_token` varchar(100) DEFAULT NULL,
    `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_users_email` (`email`),
    KEY `idx_users_username` (`username`),
    KEY `idx_users_role` (`role`),
    KEY `idx_users_active` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create categories table
CREATE TABLE IF NOT EXISTS `categories` (
    `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
    `name` varchar(100) NOT NULL,
    `description` text DEFAULT NULL,
    `slug` varchar(100) NOT NULL UNIQUE,
    `parent_id` bigint(20) unsigned DEFAULT NULL,
    `is_active` tinyint(1) NOT NULL DEFAULT 1,
    `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_categories_slug` (`slug`),
    KEY `idx_categories_parent` (`parent_id`),
    KEY `idx_categories_active` (`is_active`),
    FOREIGN KEY (`parent_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create courses table
CREATE TABLE IF NOT EXISTS `courses` (
    `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
    `title` varchar(255) NOT NULL,
    `description` longtext DEFAULT NULL,
    `short_description` text DEFAULT NULL,
    `instructor_id` bigint(20) unsigned NOT NULL,
    `category_id` bigint(20) unsigned DEFAULT NULL,
    `level` enum('beginner', 'intermediate', 'advanced') NOT NULL DEFAULT 'beginner',
    `duration` int(11) DEFAULT 0 COMMENT 'Duration in minutes',
    `price` decimal(10,2) DEFAULT 0.00,
    `thumbnail` varchar(500) DEFAULT NULL,
    `is_published` tinyint(1) NOT NULL DEFAULT 0,
    `is_featured` tinyint(1) NOT NULL DEFAULT 0,
    `status` enum('draft', 'published', 'archived') NOT NULL DEFAULT 'draft',
    `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_courses_instructor` (`instructor_id`),
    KEY `idx_courses_category` (`category_id`),
    KEY `idx_courses_published` (`is_published`),
    KEY `idx_courses_featured` (`is_featured`),
    KEY `idx_courses_status` (`status`),
    FOREIGN KEY (`instructor_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
    FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create lessons table
CREATE TABLE IF NOT EXISTS `lessons` (
    `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
    `course_id` bigint(20) unsigned NOT NULL,
    `title` varchar(255) NOT NULL,
    `description` text DEFAULT NULL,
    `content` longtext DEFAULT NULL,
    `video_url` varchar(500) DEFAULT NULL,
    `duration` int(11) DEFAULT 0 COMMENT 'Duration in minutes',
    `order_index` int(11) NOT NULL DEFAULT 0,
    `is_free` tinyint(1) NOT NULL DEFAULT 0,
    `is_published` tinyint(1) NOT NULL DEFAULT 1,
    `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_lessons_course` (`course_id`),
    KEY `idx_lessons_order` (`order_index`),
    KEY `idx_lessons_published` (`is_published`),
    FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create enrollments table
CREATE TABLE IF NOT EXISTS `enrollments` (
    `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
    `user_id` bigint(20) unsigned NOT NULL,
    `course_id` bigint(20) unsigned NOT NULL,
    `progress` int(11) NOT NULL DEFAULT 0 COMMENT 'Progress percentage',
    `enrolled_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    `completed_at` timestamp NULL DEFAULT NULL,
    `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `unique_user_course` (`user_id`, `course_id`),
    KEY `idx_enrollments_user` (`user_id`),
    KEY `idx_enrollments_course` (`course_id`),
    KEY `idx_enrollments_progress` (`progress`),
    FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
    FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create materials table
CREATE TABLE IF NOT EXISTS `materials` (
    `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
    `course_id` bigint(20) unsigned NOT NULL,
    `lesson_id` bigint(20) unsigned DEFAULT NULL,
    `title` varchar(255) NOT NULL,
    `description` text DEFAULT NULL,
    `file_path` varchar(500) NOT NULL,
    `file_name` varchar(255) NOT NULL,
    `file_size` bigint(20) unsigned NOT NULL,
    `file_type` varchar(100) NOT NULL,
    `download_count` int(11) NOT NULL DEFAULT 0,
    `is_public` tinyint(1) NOT NULL DEFAULT 0,
    `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_materials_course` (`course_id`),
    KEY `idx_materials_lesson` (`lesson_id`),
    KEY `idx_materials_public` (`is_public`),
    FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`) ON DELETE CASCADE,
    FOREIGN KEY (`lesson_id`) REFERENCES `lessons` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create progress table
CREATE TABLE IF NOT EXISTS `progress` (
    `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
    `user_id` bigint(20) unsigned NOT NULL,
    `lesson_id` bigint(20) unsigned NOT NULL,
    `status` enum('not_started', 'in_progress', 'completed') NOT NULL DEFAULT 'not_started',
    `watched_duration` int(11) DEFAULT 0 COMMENT 'Watched duration in seconds',
    `completed_at` timestamp NULL DEFAULT NULL,
    `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `unique_user_lesson` (`user_id`, `lesson_id`),
    KEY `idx_progress_user` (`user_id`),
    KEY `idx_progress_lesson` (`lesson_id`),
    KEY `idx_progress_status` (`status`),
    FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
    FOREIGN KEY (`lesson_id`) REFERENCES `lessons` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default admin user
INSERT INTO `users` (`username`, `email`, `password`, `first_name`, `last_name`, `role`, `is_active`) VALUES
('admin', 'admin@lms.com', '$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'System', 'Administrator', 'admin', 1);

-- Insert default categories
INSERT INTO `categories` (`name`, `description`, `slug`, `is_active`) VALUES
('Programming', 'Learn programming languages and software development', 'programming', 1),
('Design', 'Graphic design, UI/UX, and creative skills', 'design', 1),
('Business', 'Business management, marketing, and entrepreneurship', 'business', 1),
('Technology', 'Latest technology trends and innovations', 'technology', 1);
