import axios from "axios";

const api = axios.create({
  baseURL: "https://ai-resume-mern-app-backend.vercel.app",
  withCredentials: true,
});

export interface User {
  _id?: string;
  username: string;
  email: string;
}

export interface RegisterParams {
  username: string;
  email: string;
  password: string;
}

export interface LoginParams {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token?: string;
  message?: string;
}

export interface GetMeResponse {
  user: User;
}

export async function register({
  username,
  email,
  password,
}: RegisterParams): Promise<AuthResponse | undefined> {
  try {
    const response = await api.post<AuthResponse>("/api/auth/register", {
      username,
      email,
      password,
    });

    return response.data;
  } catch (err) {
    console.log(err);
  }
}

export async function login({
  email,
  password,
}: LoginParams): Promise<AuthResponse | undefined> {
  try {
    const response = await api.post<AuthResponse>("/api/auth/login", {
      email,
      password,
    });

    return response.data;
  } catch (err) {
    console.log(err);
  }
}

export async function logout(): Promise<{ message?: string } | undefined> {
  try {
    const response = await api.get<{
      message?: string;
    }>("/api/auth/logout");

    return response.data;
  } catch (err) {
    console.log(err);
  }
}

export async function getMe(): Promise<GetMeResponse | undefined> {
  try {
    const response = await api.get<GetMeResponse>("/api/auth/get-me");

    return response.data;
  } catch (err) {
    console.log(err);
  }
}

export default api;
