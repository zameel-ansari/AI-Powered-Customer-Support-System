import api from "../../../services/api";
import type { Category } from "../types/category";

export const categoryService = {
  async getCategories(): Promise<Category[]> {
    const response = await api.get<Category[]>("/categories");
    return response.data;
  },
};