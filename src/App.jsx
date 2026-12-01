import "./App.css";
import { createBrowserRouter, Link, RouterProvider } from "react-router-dom";
import Signup from "./pages/SignUp";
import Signin from "./pages/SignIn";
import ErrorPage from "./pages/Error";
import DashboardPage from "./pages/dashboard";

function App() {
  const myRouter = createBrowserRouter([
    {
      path: "/",
      element: <DashboardPage />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/login",
      element: <Signin />,
    },
    {
      path: "/register",
      element: <Signup />,
    },
  ]);

  return <>{<RouterProvider router={myRouter} />}</>;
}

export default App;
