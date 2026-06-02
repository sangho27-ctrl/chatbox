import { api } from '../api/axios';
import { ENDPOINTS } from '../api/endpoints';

export const categoryService = {
  getCategories: async (params) => {
    const response = await api.get(ENDPOINTS.CATEGORIES.LIST, { params });
    return response.data;
  },
  getCategoryDetails: async (id) => {
    const response = await api.get(ENDPOINTS.CATEGORIES.DETAILS(id));
    return response.data;
  },
};
