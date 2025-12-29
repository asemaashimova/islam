/**
 * Custom React Hooks for API calls
 * Loading жана Error state'терди башкаруу
 */

import { useState, useEffect } from 'react';
import type { UserProfile, ApiError } from './types';
import { profileAPI } from './services';

/**
 * Generic API Hook with Loading and Error states
 */
export function useAPI<T>(
  apiFunction: () => Promise<T>,
  dependencies: any[] = []
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<ApiError | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await apiFunction();
        
        if (isMounted) {
          setData(result);
        }
      } catch (err: any) {
        if (isMounted) {
          setError({
            message: err.response?.data?.message || err.message || 'Каталык пайда болду',
            details: err.response?.data,
          });
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, dependencies);

  return { data, loading, error };
}

/**
 * Hook for User Profile with auto-fetch
 */
export function useUserProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<ApiError | null>(null);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await profileAPI.getMyProfile();
      setProfile(data);
    } catch (err: any) {
      setError({
        message: err.response?.data?.message || err.message || 'Профилди жүктөөдө каталык',
        details: err.response?.data,
      });
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (data: Partial<UserProfile>) => {
    try {
      setLoading(true);
      setError(null);
      const updatedProfile = await profileAPI.updateMyProfile(data);
      setProfile(updatedProfile);
      return updatedProfile;
    } catch (err: any) {
      setError({
        message: err.response?.data?.message || err.message || 'Профилди жаңыртууда каталык',
        details: err.response?.data,
      });
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const uploadAvatar = async (file: File) => {
    try {
      setLoading(true);
      setError(null);
      const updatedProfile = await profileAPI.uploadAvatar(file);
      setProfile(updatedProfile);
      return updatedProfile;
    } catch (err: any) {
      setError({
        message: err.response?.data?.message || err.message || 'Сүрөттү жүктөөдө каталык',
        details: err.response?.data,
      });
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return { 
    profile, 
    loading, 
    error, 
    refetch: fetchProfile,
    updateProfile,
    uploadAvatar
  };
}

/**
 * Hook for any async API call with manual trigger
 */
export function useAsyncAPI<T, P = void>(
  apiFunction: (params: P) => Promise<T>
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<ApiError | null>(null);

  const execute = async (params: P) => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiFunction(params);
      setData(result);
      return result;
    } catch (err: any) {
      const apiError: ApiError = {
        message: err.response?.data?.message || err.message || 'Каталык пайда болду',
        details: err.response?.data,
      };
      setError(apiError);
      throw apiError;
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setData(null);
    setError(null);
    setLoading(false);
  };

  return { data, loading, error, execute, reset };
}
