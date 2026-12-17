import React, { useContext } from "react";
import AuthLayout from "../components/Layouts/AuthLayout";
import FormSignIn from "../components/Fragments/FormSignIn";
import { loginService } from "../service/authService";
import { AuthContext } from "../components/context/authContext";

function SignIn() {
  const { login } = useContext(AuthContext);

  const handleLogin = async (email, password) => {
    try {
      const response = await loginService(email, password);

      const token =
        response?.refreshToken || response?.accessToken || response?.token;
      if (!token) {
        console.error("Token tidak ditemukan di response:", response);
        return;
      }
      login(token);
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  return (
    <>
      <AuthLayout>
        <FormSignIn onSubmit={handleLogin} />
      </AuthLayout>
    </>
  );
}

export default SignIn;
