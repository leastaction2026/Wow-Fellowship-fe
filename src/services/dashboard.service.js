import apiClient from './apiClient';

export const dashboardService = {
  async getOverview() {
    const res = await apiClient.get('/dashboard/overview');
    return res.data.data;
  },

  async getRecentEnquiries() {
    const res = await apiClient.get('/dashboard/recent-enquiries');
    return res.data.data.enquiries;
  },
};
