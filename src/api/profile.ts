import { profileClient } from './client';
import type { Profile, ProfileUpdate, UserPreferences } from '@/types';

export const profileApi = {
  getMyProfile() {
    return profileClient.get<Profile>('/profiles/me');
  },

  updateProfile(data: ProfileUpdate) {
    return profileClient.patch<Profile>('/profiles/me', data);
  },

  uploadAvatar(file: File) {
    const formData = new FormData();
    formData.append('avatar', file);
    return profileClient.put<Profile>('/profiles/me/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  deleteAvatar() {
    return profileClient.delete('/profiles/me/avatar');
  },

  getPreferences() {
    return profileClient.get<UserPreferences>('/profiles/me/preferences');
  },

  updatePreferences(data: Partial<UserPreferences>) {
    return profileClient.patch<UserPreferences>('/profiles/me/preferences', data);
  },

  getPublicProfile(userId: string) {
    return profileClient.get<Profile>(`/profiles/${userId}`);
  },
};
