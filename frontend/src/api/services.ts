/**
 * API Service Functions
 * Backend менен байланышуу үчүн бардык функциялар
 */

import axiosInstance from './axios';
import type { 
  LoginCredentials, 
  LoginResponse, 
  RegisterData, 
  UserProfile 
} from './types';

/**
 * Authentication Services
 */
export const authAPI = {
  // Login - токен алуу
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await axiosInstance.post<LoginResponse>(
      '/auth/login/',
      credentials
    );
    
    // Токендерди сактоо
    localStorage.setItem('access_token', response.data.access);
    localStorage.setItem('refresh_token', response.data.refresh);
    
    return response.data;
  },

  // Register - жаңы колдонуучу каттоо
  register: async (data: RegisterData): Promise<UserProfile> => {
    const response = await axiosInstance.post<UserProfile>(
      '/profiles/register/',
      data
    );
    return response.data;
  },

  // Logout - токендерди өчүрүү
  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  },

  // Check authentication status
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('access_token');
  },
};

/**
 * User Profile Services
 */
export const profileAPI = {
  // Get current user's profile
  getMyProfile: async (): Promise<UserProfile> => {
    const response = await axiosInstance.get<UserProfile>('/profiles/me/');
    return response.data;
  },

  // Update current user's profile
  updateMyProfile: async (data: Partial<UserProfile>): Promise<UserProfile> => {
    const response = await axiosInstance.patch<UserProfile>('/profiles/me/', data);
    return response.data;
  },

  // Upload avatar
  uploadAvatar: async (file: File): Promise<UserProfile> => {
    const formData = new FormData();
    formData.append('avatar', file);

    const response = await axiosInstance.patch<UserProfile>(
      '/profiles/me/',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  },
};

/**
 * Example: General API Functions
 * Башка маалыматтар үчүн да ушундай service'лерди жазса болот
 */
export const contentAPI = {
  // Get all Surahs
  getSurahs: async () => {
    const response = await axiosInstance.get('/surahs/');
    return response.data.results || response.data;
  },

  // Get specific Surah
  getSurah: async (id: number) => {
    const response = await axiosInstance.get(`/surahs/${id}/`);
    return response.data;
  },

  // Get all Prophets
  getProphets: async () => {
    const response = await axiosInstance.get('/prophets/');
    return response.data.results || response.data;
  },

  // Get specific Prophet
  getProphet: async (id: number) => {
    const response = await axiosInstance.get(`/prophets/${id}/`);
    return response.data;
  },

  // Get all Allah Names (99 Names)
  getAllahNames: async () => {
    const response = await axiosInstance.get('/allah-names/');
    return response.data.results || response.data;
  },

  // Get specific Allah Name
  getAllahName: async (id: number) => {
    const response = await axiosInstance.get(`/allah-names/${id}/`);
    return response.data;
  },

  // Get all Prayer Times
  getPrayerTimes: async () => {
    const response = await axiosInstance.get('/prayers/');
    return response.data.results || response.data;
  },

  // Get specific Prayer
  getPrayer: async (id: number) => {
    const response = await axiosInstance.get(`/prayers/${id}/`);
    return response.data;
  },

  // Get all Videos
  getVideos: async () => {
    const response = await axiosInstance.get('/videos/');
    return response.data.results || response.data;
  },

  // Get specific Video
  getVideo: async (id: number) => {
    const response = await axiosInstance.get(`/videos/${id}/`);
    return response.data;
  },

  // Get all Images
  getImages: async () => {
    const response = await axiosInstance.get('/images/');
    return response.data.results || response.data;
  },

  // Get specific Image
  getImage: async (id: number) => {
    const response = await axiosInstance.get(`/images/${id}/`);
    return response.data;
  },

  // Get all Hadiths
  getHadiths: async () => {
    const response = await axiosInstance.get('/hadiths/');
    return response.data.results || response.data;
  },

  // Get specific Hadith
  getHadith: async (id: number) => {
    const response = await axiosInstance.get(`/hadiths/${id}/`);
    return response.data;
  },

  // Get all Stories
  getStories: async () => {
    const response = await axiosInstance.get('/stories/');
    return response.data;
  },

  // Get specific Story
  getStory: async (id: number) => {
    const response = await axiosInstance.get(`/stories/${id}/`);
    return response.data;
  },
};
