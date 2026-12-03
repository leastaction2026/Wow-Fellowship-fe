import apiClient from './apiClient';

export const adminService = {
  async getProfile() {
    const res = await apiClient.get('/admin/profile');
    return res.data.data.profile;
  },

  async updateProfile(payload) {
    const res = await apiClient.patch('/admin/profile', payload);
    return res.data.data.profile;
  },
};
