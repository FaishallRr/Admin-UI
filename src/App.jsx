import "./App.css";
import { createBrowserRouter, Link, RouterProvider } from "react-router-dom";
import SignUpPage from "./pages/SignUp";
import SignInPage from "./pages/SignIn";
import ErrorPage from "./pages/error";
import DashboardPage from "./pages/Dashboard";
import BalancePage from "./pages/balance";

// Latihan
import PageLatihanDashboard from "./latihan/pages/PageDashboard";

function App() {
  const myRouter = createBrowserRouter([
    {
      path: "/",
      element: <DashboardPage />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/login",
      element: <SignInPage />,
    },
    {
      path: "/register",
      element: <SignUpPage />,
    },
    {
      path: "/balance",
      element: <BalancePage />,
    },
    {
      path: "/latihan/dashboard",
      element: <PageLatihanDashboard />,
    },
  ]);

  return <>{<RouterProvider router={myRouter} />}</>;
}

export default App;
