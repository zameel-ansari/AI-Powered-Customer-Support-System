import api from "../../../services/api";
import type { User, CreateUserRequest } from "../types/user";

const userService = {
  async getAll(): Promise<User[]> {
    const response = await api.get<User[]>("/Users");
    return response.data;
  },

  async getById(id: string): Promise<User> {
    const response = await api.get<User>(`/Users/${id}`);
    return response.data;
  },

  async create(data: CreateUserRequest): Promise<User> {
    const response = await api.post<User>("/Users", data);
    return response.data;
  },

  async updateRole(id: string, role: string): Promise<User> {
    const response = await api.patch<User>(`/Users/${id}/role`, { role });
    return response.data;
  },

  async updateStatus(id: string, isActive: boolean): Promise<User> {
    const response = await api.patch<User>(`/Users/${id}/status`, {
      isActive,
    });
    return response.data;
  },
};

export default userService;