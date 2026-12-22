import axios from "axios";
import { IAuthRequest } from "../types/IAuthRequest";

// A host without a backend may answer every path with index.html and status 200
function parseAuthResponse(response: Partial<IAuthRequest> | string | null): IAuthRequest {
  if (typeof response !== "object" || !response?.user || !response.token) {
    throw new Error("Unexpected response from the server. Is the backend running?");
  }
  return { user: response.user, token: response.token };
}

const authService = {
  login: async (user: any): Promise<IAuthRequest> => {
    const response = await axios.post("/auth/login", user);
    return parseAuthResponse(response.data);
  },

  register: async (user: any): Promise<IAuthRequest> => {
    const response = await axios.post("/auth/register", user);
    return parseAuthResponse(response.data);
  },
};

export default authService;
