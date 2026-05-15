import { useContext, useEffect } from "react";

import { AuthContext } from "../auth.context";

import {
  login,
  register,
  logout,
  getMe,
  type User,
} from "../services/auth.api";

interface LoginParams {
  email: string;
  password: string;
}

interface RegisterParams {
  username: string;
  email: string;
  password: string;
}

interface AuthContextType {
  user: User | null;
  setUser: React.Dispatch<
    React.SetStateAction<User | null>
  >;
  loading: boolean;
  setLoading: React.Dispatch<
    React.SetStateAction<boolean>
  >;
}

interface AuthResponse {
  user: User;
}

export const useAuth = () => {
  const context = useContext(
    AuthContext,
  ) as AuthContextType | undefined;

  if (!context) {
    throw new Error(
      "useAuth must be used within an AuthProvider",
    );
  }

  const {
    user,
    setUser,
    loading,
    setLoading,
  } = context;

  const handleLogin = async ({
    email,
    password,
  }: LoginParams): Promise<void> => {
    setLoading(true);

    try {
      const data = (await login({
        email,
        password,
      })) as AuthResponse | undefined;

      if (data?.user) {
        setUser(data.user);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async ({
    username,
    email,
    password,
  }: RegisterParams): Promise<void> => {
    setLoading(true);

    try {
      const data = (await register({
        username,
        email,
        password,
      })) as AuthResponse | undefined;

      if (data?.user) {
        setUser(data.user);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout =
    async (): Promise<void> => {
      setLoading(true);

      try {
        await logout();

        setUser(null);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    const getAndSetUser =
      async (): Promise<void> => {
        try {
          const data = (await getMe()) as
            | AuthResponse
            | undefined;

          if (data?.user) {
            setUser(data.user);
          }
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      };

    getAndSetUser();
  }, []);

  return {
    user,
    loading,
    handleRegister,
    handleLogin,
    handleLogout,
  };
};