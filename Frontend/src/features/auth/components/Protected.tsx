import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router";
import React, { type ReactNode } from "react";

interface User {
  _id?: string;
  username?: string;
  email?: string;
}

interface UseAuthType {
  loading: boolean;
  user: User | null;
}

interface ProtectedProps {
  children: ReactNode;
}

const Protected = ({ children }: ProtectedProps): React.ReactElement => {
  const { loading, user } = useAuth() as UseAuthType;

  if (loading) {
    return (
      <main>
        <h1>Loading...</h1>
      </main>
    );
  }

  if (!user) {
    return <Navigate to={"/login"} />;
  }

  return <>{children}</>;
};

export default Protected;
