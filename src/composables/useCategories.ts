import categoriesData from '../../storage/categories.json';
import type { Category } from '../types';

export function useCategories() {
  const categories: Category[] = categoriesData;
  const categoryNames = categories.map(c => c.name);

  return {
    categories,
    categoryNames
  };
}
