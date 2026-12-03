import apiClient from './apiClient';

export const publicService = {
  async getUpcomingGatherings() {
    const res = await apiClient.get('/gatherings', {
      params: { sortBy: 'eventDate', sortOrder: 'asc', limit: 50 },
    });
    return res.data.data.gatherings || [];
  },

  async submitEnquiry(payload) {
    const res = await apiClient.post('/enquiries', payload);
    return res.data;
  },
};
