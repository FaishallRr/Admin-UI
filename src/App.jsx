import "./App.css";
import { createBrowserRouter, Link, RouterProvider } from "react-router-dom";
import SignUpPage from "./pages/SignUp";
import SignInPage from "./pages/SignIn";
import ErrorPage from "./pages/Error";
import DashboardPage from "./pages/dashboard";
import BalancePage from "./pages/balance";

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
  ]);

  return <>{<RouterProvider router={myRouter} />}</>;
}

export default App;
