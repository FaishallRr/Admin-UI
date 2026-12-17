import "./App.css";
import { useContext } from "react";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import SignUpPage from "./pages/SignUp";
import SignInPage from "./pages/SignIn";
import ErrorPage from "./pages/error";
import DashboardPage from "./pages/Dashboard";
import BalancePage from "./pages/balance";
import { AuthContext } from "./components/context/authContext";

// Latihan
import PageLatihanDashboard from "./latihan/pages/PageDashboard";

function App() {
  const { user } = useContext(AuthContext);

  const RequireAuth = ({ children }) => {
    return user ? children : <Navigate to="/login" replace />;
  };

  const NotRequireAuth = ({ children }) => {
    return user ? <Navigate to="/" replace /> : children;
  };

  const myRouter = createBrowserRouter([
    {
      path: "/",
      element: (
        <RequireAuth>
          <DashboardPage />
        </RequireAuth>
      ),
      errorElement: <ErrorPage />,
    },
    {
      path: "/login",
      element: (
        <NotRequireAuth>
          <SignInPage />
        </NotRequireAuth>
      ),
    },
    {
      path: "/register",
      element: (
        <NotRequireAuth>
          <SignUpPage />
        </NotRequireAuth>
      ),
    },
    {
      path: "/balance",
      element: (
        <RequireAuth>
          <BalancePage />
        </RequireAuth>
      ),
    },
    {
      path: "/latihan/dashboard",
      element: <PageLatihanDashboard />,
    },
  ]);

  return <>{<RouterProvider router={myRouter} />}</>;
}

export default App;
