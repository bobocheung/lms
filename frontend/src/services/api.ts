import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { 
  ApiResponse, 
  User, 
  Course, 
  Category, 
  Lesson, 
  Material, 
  Enrollment, 
  Progress,
  LoginCredentials,
  RegisterData,
  ProfileUpdateData,
  PasswordChangeData,
  PaginatedResponse,
  CourseListResponse
} from '../types';

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  login: async (credentials: LoginCredentials): Promise<ApiResponse<{ user: User; token: string }>> => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  register: async (userData: RegisterData): Promise<ApiResponse<{ user: User; token: string }>> => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  logout: async (): Promise<ApiResponse> => {
    const response = await api.post('/auth/logout');
    return response.data;
  },

  getProfile: async (): Promise<User> => {
    const response = await api.get('/auth/profile');
    return response.data.data.user;
  },

  updateProfile: async (data: ProfileUpdateData): Promise<User> => {
    const response = await api.put('/auth/profile', data);
    return response.data.data.user;
  },

  changePassword: async (data: PasswordChangeData): Promise<ApiResponse> => {
    const response = await api.put('/auth/change-password', data);
    return response.data;
  },

  refresh: async (): Promise<ApiResponse<{ token: string }>> => {
    const response = await api.post('/auth/refresh');
    return response.data;
  },
};

// Course API
export const courseApi = {
  getAll: async (params?: {
    page?: number;
    per_page?: number;
    category?: string;
    level?: string;
    search?: string;
  }): Promise<CourseListResponse> => {
    const response = await api.get('/courses', { params });
    return response.data.data;
  },

  getById: async (id: number): Promise<Course> => {
    const response = await api.get(`/courses/${id}`);
    return response.data.data;
  },

  getFeatured: async (): Promise<Course[]> => {
    const response = await api.get('/courses/featured');
    return response.data.data;
  },

  getByCategory: async (categorySlug: string): Promise<PaginatedResponse<Course>> => {
    const response = await api.get(`/categories/${categorySlug}/courses`);
    return response.data.data;
  },

  enroll: async (courseId: number): Promise<ApiResponse> => {
    const response = await api.post(`/courses/${courseId}/enroll`);
    return response.data;
  },

  getEnrollment: async (courseId: number): Promise<Enrollment | null> => {
    try {
      const response = await api.get(`/courses/${courseId}/enrollment`);
      return response.data.data;
    } catch (error) {
      return null;
    }
  },
};

// Category API
export const categoryApi = {
  getAll: async (): Promise<Category[]> => {
    const response = await api.get('/categories');
    return response.data.data;
  },

  getBySlug: async (slug: string): Promise<Category> => {
    const response = await api.get(`/categories/${slug}`);
    return response.data.data;
  },
};

// Lesson API
export const lessonApi = {
  getByCourse: async (courseId: number): Promise<Lesson[]> => {
    const response = await api.get(`/courses/${courseId}/lessons`);
    return response.data.data;
  },

  getById: async (id: number): Promise<Lesson> => {
    const response = await api.get(`/lessons/${id}`);
    return response.data.data;
  },

  updateProgress: async (lessonId: number, data: {
    status: string;
    watched_duration?: number;
  }): Promise<ApiResponse> => {
    const response = await api.post(`/lessons/${lessonId}/progress`, data);
    return response.data;
  },
};

// Material API
export const materialApi = {
  getByCourse: async (courseId: number): Promise<Material[]> => {
    const response = await api.get(`/courses/${courseId}/materials`);
    return response.data.data;
  },

  getByLesson: async (lessonId: number): Promise<Material[]> => {
    const response = await api.get(`/lessons/${lessonId}/materials`);
    return response.data.data;
  },

  download: async (materialId: number): Promise<Blob> => {
    const response = await api.get(`/materials/${materialId}/download`, {
      responseType: 'blob',
    });
    return response.data;
  },
};

// User API
export const userApi = {
  getEnrollments: async (): Promise<Enrollment[]> => {
    const response = await api.get('/user/enrollments');
    return response.data.data;
  },

  getProgress: async (): Promise<Progress[]> => {
    const response = await api.get('/user/progress');
    return response.data.data;
  },

  getDashboard: async (): Promise<{
    total_courses: number;
    completed_courses: number;
    total_lessons: number;
    completed_lessons: number;
    recent_activity: any[];
  }> => {
    const response = await api.get('/user/dashboard');
    return response.data.data;
  },
};

// File upload API
export const fileApi = {
  upload: async (file: File, type: 'avatar' | 'material'): Promise<{ url: string }> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);

    const response = await api.post('/files/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data.data;
  },
};

export default api;
