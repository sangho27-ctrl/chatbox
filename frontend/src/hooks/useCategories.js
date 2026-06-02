import { useQuery } from '@tanstack/react-query';
import { categoryService } from '../services/category.service';

export const useCategories = (params) => {
  return useQuery({
    queryKey: ['categories', params],
    queryFn: () => categoryService.getCategories(params),
  });
};
