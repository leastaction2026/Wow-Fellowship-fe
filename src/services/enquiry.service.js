import apiClient from './apiClient';

function cleanParams(params = {}) {
  const cleaned = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== '' && value !== undefined && value !== null) {
      cleaned[key] = value;
    }
  }
  return cleaned;
}

export const enquiryService = {
  async list(params = {}) {
    const res = await apiClient.get('/enquiries', { params: cleanParams(params) });
    return {
      items: res.data.data.enquiries,
      pagination: res.data.meta.pagination,
      summary: res.data.meta.summary || null,
    };
  },

  async getById(id) {
    const res = await apiClient.get(`/enquiries/${id}`);
    return res.data.data.enquiry;
  },

  async update(id, payload) {
    const res = await apiClient.patch(`/enquiries/${id}`, payload);
    return res.data.data.enquiry;
  },

  async remove(id) {
    const res = await apiClient.delete(`/enquiries/${id}`);
    return res.data.data;
  },
};
