export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  role: 'student' | 'instructor' | 'admin';
  avatar?: string;
  is_active: boolean;
  last_login?: string;
  created_at: string;
  updated_at: string;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  short_description?: string;
  instructor: string | User;
  instructor_id?: number;
  category: string | Category;
  category_id?: number;
  level: 'beginner' | 'intermediate' | 'advanced' | '初級' | '中級' | '高級';
  duration: string | number;
  price: number;
  thumbnail?: string;
  image_url?: string;
  rating?: number;
  students_count?: number;
  lessons_count?: number;
  is_published?: boolean;
  is_featured?: boolean;
  status?: 'draft' | 'published' | 'archived';
  created_at?: string;
  updated_at?: string;
  enrollment_count?: number;
  average_rating?: number;
  completion_rate?: number;
}

export interface Category {
  id: number;
  name: string;
  description?: string;
  slug?: string;
  parent_id?: number;
  is_active?: boolean;
  count?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Lesson {
  id: number;
  course_id: number;
  title: string;
  description?: string;
  content?: string;
  video_url?: string;
  duration: number;
  order_index: number;
  is_free: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Material {
  id: number;
  course_id: number;
  lesson_id?: number;
  title: string;
  description?: string;
  file_path: string;
  file_name: string;
  file_size: number;
  file_type: string;
  download_count: number;
  is_public: boolean;
  created_at: string;
  updated_at: string;
}

export interface Enrollment {
  id: number;
  user_id: number;
  course_id: number;
  progress: number;
  enrolled_at: string;
  completed_at?: string;
  created_at: string;
  updated_at: string;
  user?: User;
  course?: Course;
}

export interface Progress {
  id: number;
  user_id: number;
  lesson_id: number;
  status: 'not_started' | 'in_progress' | 'completed';
  watched_duration: number;
  completed_at?: string;
  created_at: string;
  updated_at: string;
  lesson?: Lesson;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface CourseListResponse {
  courses: Course[];
  pagination: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
}

export interface RegisterFormData extends RegisterData {
  confirm_password: string;
}

export interface ProfileUpdateData {
  first_name?: string;
  last_name?: string;
  avatar?: string;
}

export interface PasswordChangeData {
  current_password: string;
  new_password: string;
  confirm_password: string;
}
