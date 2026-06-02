import { api } from '../api/axios';
import { ENDPOINTS } from '../api/endpoints';

export const orderService = {
  getOrders: async () => {
    const response = await api.get(ENDPOINTS.ORDERS.LIST);
    return response.data;
  },
  getOrderDetails: async (id) => {
    const response = await api.get(ENDPOINTS.ORDERS.DETAILS(id));
    return response.data;
  },
  createOrder: async (orderData) => {
    const response = await api.post(ENDPOINTS.ORDERS.CREATE, orderData);
    return response.data;
  },
};
