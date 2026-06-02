import { api } from '../api/axios';
import { ENDPOINTS } from '../api/endpoints';

export const productService = {
  getProducts: async (params) => {
    const response = await api.get(ENDPOINTS.PRODUCTS.LIST, { params });
    return response.data;
  },
  getProductDetails: async (id) => {
    const response = await api.get(ENDPOINTS.PRODUCTS.DETAILS(id));
    return response.data;
  },
};
