import { createContext, useContext, useEffect, useState } from "react";
import authService from "../services/authService";
import { IUser } from "../types/IUser";
import { getSafeRedirect } from "../utils/redirect";

interface IAuthProvider {
  children: React.ReactNode;
}

interface IAuthContext {
  currentUser: IUser | null;
  setCurrentUser: React.Dispatch<React.SetStateAction<IUser | null>>;
  login: (user: any) => Promise<void>;
  register: (user: any) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<IAuthContext | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

function readStoredUser(): IUser | null {
  const storedUser = localStorage.getItem("user");
  if (!storedUser) return null;
  try {
    return JSON.parse(storedUser);
  } catch (error) {
    // Otherwise the app would crash on every start until the user clears the browser storage
    console.error("Stored user is not readable, please log in again:", error);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    return null;
  }
}

export function AuthProvider({ children }: IAuthProvider) {
  const [currentUser, setCurrentUser] = useState<IUser | null>(readStoredUser);

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(currentUser));
  }, [currentUser]);

  async function login(user: any) {
    const res = await authService.login(user);
    const searchParams = new URLSearchParams(window.location.search);
    const redirectUrl = getSafeRedirect(searchParams.get("redirect"));
    setCurrentUser(res.user);
    localStorage.setItem("token", res.token);
    window.location.href = redirectUrl;
  }

  async function register(user: any) {
    const res = await authService.register(user);
    setCurrentUser(res.user);
    localStorage.setItem("token", res.token);
    window.location.href = "/";
  }

  function logout() {
    setCurrentUser(null);
    localStorage.clear();
    window.location.href = "/";
  }

  const values = {
    currentUser,
    setCurrentUser,
    login,
    register,
    logout
  };

  return (
    <AuthContext value={values}>
      {children}
    </AuthContext>
  );
}