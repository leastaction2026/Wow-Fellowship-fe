import apiClient from './apiClient';

export const contactInfoService = {
  async getPublic() {
    const res = await apiClient.get('/contact-info');
    return res.data.data.contactInfo;
  },

  async getAdmin() {
    const res = await apiClient.get('/contact-info/admin');
    return res.data.data.contactInfo;
  },

  async updateAdmin(payload) {
    const res = await apiClient.patch('/contact-info/admin', payload);
    return res.data.data.contactInfo;
  },
};
