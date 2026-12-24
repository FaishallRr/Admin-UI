import { useState, useContext } from "react";
import AuthLayout from "../components/Layouts/AuthLayout";
import FormSignIn from "../components/Fragments/FormSignIn";
import { loginService } from "../service/authService";
import { AuthContext } from "../components/context/authContext";
import AppSnackbar from "../components/Elements/AppSnackbar";

function SignIn() {
  const { login } = useContext(AuthContext);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const handleLogin = async (email, password) => {
    try {
      const response = await loginService(email, password);

      const token =
        response?.refreshToken || response?.accessToken || response?.token;
      if (!token) {
        console.error("Token tidak ditemukan di response:", response);
        throw { msg: "Token tidak ditemukan di response" };
      }
      login(token);
    } catch (error) {
      console.error("Login error:", error);
      setSnackbar({
        open: true,
        message: error?.msg || error?.message || "Login gagal",
        severity: "error",
      });
    }
  };

  return (
    <>
      <AuthLayout>
        <FormSignIn onSubmit={handleLogin} />

        <AppSnackbar
          open={snackbar.open}
          message={snackbar.message}
          severity={snackbar.severity}
          onClose={handleCloseSnackbar}
        />
      </AuthLayout>
    </>
  );
}

export default SignIn;
