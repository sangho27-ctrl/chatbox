import { useMutation, useQuery } from '@tanstack/react-query';
import { orderService } from '../services/order.service';

export const useOrders = () => {
  return useQuery({
    queryKey: ['orders'],
    queryFn: orderService.getOrders,
  });
};

export const useCreateOrder = () => {
  return useMutation({
    mutationFn: orderService.createOrder,
  });
};
