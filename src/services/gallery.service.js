import apiClient from './apiClient';

/**
 * Inserts Cloudinary transformation parameters (f_auto, q_auto, optional width)
 * into Cloudinary /upload/ URLs for fast, responsive image delivery.
 */
export function getOptimizedCloudinaryUrl(url, { width } = {}) {
  if (!url || typeof url !== 'string') return '';
  const marker = '/upload/';
  if (!url.includes('res.cloudinary.com') || !url.includes(marker)) {
    return url;
  }

  const transforms = ['f_auto', 'q_auto'];
  if (width && Number.isFinite(Number(width))) {
    transforms.push(`w_${Math.round(Number(width))}`, 'c_limit');
  }

  return url.replace(marker, `${marker}${transforms.join(',')}/`);
}

export const galleryService = {
  async getPublicGallery({ page = 1, limit = 24 } = {}) {
    const res = await apiClient.get('/gallery', {
      params: { page, limit },
    });
    return {
      images: res.data?.data?.images || [],
      pagination: res.data?.meta?.pagination || null,
    };
  },

  async getLatestGallery() {
    const res = await apiClient.get('/gallery/latest');
    return res.data?.data?.images || [];
  },

  async getAdminGallery({ page = 1, limit = 18 } = {}) {
    const res = await apiClient.get('/gallery', {
      params: { page, limit },
    });
    return {
      images: res.data?.data?.images || [],
      pagination: res.data?.meta?.pagination || null,
    };
  },

  async uploadFiles(items = [], onUploadProgress) {
    const formData = new FormData();
    const sourceTypes = [];

    items.forEach((item) => {
      formData.append('images', item.file);
      sourceTypes.push(item.sourceType === 'PASTE' ? 'PASTE' : 'FILE');
    });
    formData.append('sourceTypes', JSON.stringify(sourceTypes));

    const res = await apiClient.post('/gallery/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 120000,
      onUploadProgress,
    });
    return res.data?.data?.images || [];
  },

  async uploadUrls(urls = []) {
    const res = await apiClient.post(
      '/gallery/upload-url',
      { urls },
      { timeout: 120000 }
    );
    return res.data?.data?.images || [];
  },

  async deleteImage(id) {
    const res = await apiClient.delete(`/gallery/${id}`);
    return res.data?.data || {};
  },
};
