import { createBrowserRouter, Outlet } from "react-router";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Protected from "./features/auth/components/Protected";
import Home from "./features/interview/pages/Home";
import Interview from "./features/interview/pages/Interview";
import DashboardHeader from "./features/interview/Components/DashboardHeader";

const ProtectedLayout = (): React.ReactElement => (
  <>
    <DashboardHeader />
    <Outlet />
  </>
);

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/",
    element: (
      <Protected>
        <ProtectedLayout />
      </Protected>
    ),
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "interview/:interviewId",
        element: <Interview />,
      },
    ],
  },
]);
