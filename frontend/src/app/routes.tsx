
import { createBrowserRouter } from "react-router-dom";

import AppLayout from "../components/layout/AppLayout";

import DashboardPage from "../features/tickets/pages/DashboardPage";
import TicketsPage from "../features/tickets/pages/TicketsPage";
//import CreateTicketPage from "../features/tickets/pages/CreateTicketPage";
import TicketDetailsPage from "../features/tickets/pages/TicketDetailsPage";

import LoginPage from "../features/auth/pages/LoginPage";
import ProtectedRoute from "../features/auth/components/ProtectedRoute";
import AdminRoute from "../features/auth/components/AdminRoute";

import UsersPage from "../features/users/pages/UsersPage";
import LandingPage from "../features/public/pages/LandingPage";
import SubmitTicketPage from "../features/public/pages/SubmitTicketPage";
import TrackTicketPage from "../features/public/pages/TrackTicketPage";

export const router = createBrowserRouter([
  // Public routes
  {
    path: "/",
    element: <LandingPage />,
  },
    {
    path: "/submit-ticket",
    element: <SubmitTicketPage />,
    },
    {
  path: "/track-ticket",
  element: <TrackTicketPage />,
},
  {
    path: "/login",
    element: <LoginPage />,
  },

  // Protected staff workspace
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: "/dashboard", element: <DashboardPage /> },
          { path: "/tickets", element: <TicketsPage /> },
          //{ path: "/tickets/create", element: <CreateTicketPage /> },
          { path: "/tickets/:id", element: <TicketDetailsPage /> },
          {
            element: <AdminRoute />,
            children: [
              { path: "/users", element: <UsersPage /> },
            ],
          },
        ],
      },
    ],
  },
]);
