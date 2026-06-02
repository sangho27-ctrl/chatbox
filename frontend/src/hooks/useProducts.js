import { useQuery } from '@tanstack/react-query';
import { productService } from '../services/product.service';

export const useProducts = (params) => {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => productService.getProducts(params),
  });
};

export const useProductDetails = (id) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productService.getProductDetails(id),
    enabled: !!id,
  });
};
