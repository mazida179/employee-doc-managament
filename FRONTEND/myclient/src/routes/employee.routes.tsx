import { type RouteObject } from "react-router-dom";
import ProtectedRout from "../utils/ProtectedRout";
import AuthProvider from "../utils/AuthContext";
import EmployeeDashboard from "../components/employee/EmployeeDashboard";
import EmployeeProfile from "../components/employee/EmployeeProfile";
import DashboardLayout from "../components/DashboardLayout";

export const empRoutes: RouteObject[] = [
  {
    path: "/dashboard",
    element: <AuthProvider><ProtectedRout allowedRoles={['employee', 'admin', 'hr']} /></AuthProvider>,
    children: [
      {
        element: <DashboardLayout />,   // <-- shared layout, rendered ONCE
        children: [
          { index: true, element: <EmployeeDashboard /> },
          { path: "profile", element: <EmployeeProfile /> },
        ],
      },
    ],
  },
];