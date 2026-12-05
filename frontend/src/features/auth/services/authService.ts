import api from "../../../services/api";
import type {
  LoginRequest,
  LoginResponse,
  AuthUser,
} from "../types/auth";

const authService = {
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>("/Auth/login", data);
    localStorage.setItem("accessToken", response.data.token);
    return response.data;
  },

  async getCurrentUser(): Promise<AuthUser> {
    const response = await api.get<AuthUser>("/Auth/user");
    return response.data;
  },

  logout() {
    localStorage.removeItem("accessToken");
  },
};

export default authService;