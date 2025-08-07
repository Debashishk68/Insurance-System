import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import SocialButton from "../../components/SocialButton";
import InputField from "../../components/InputField";
import Button from "../../components/Button";
import {useLogin} from "../../hooks/useAuth";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");
  const navigate = useNavigate();

  const { mutate: login, isPending, isError, error: loginError, isSuccess, data } = useLogin();

  const validateEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return setFormError("All fields are required.");
    if (!validateEmail(email)) return setFormError("Please enter a valid email.");
    setFormError("");
    login({ email, password });
  };

  useEffect(() => {
    if (isError) {
      toast.error(
        loginError?.response?.data?.message || loginError?.message || "Authentication error",
        { position: "top-right" }
      );
    }
    if (isSuccess && data?.role) {
      toast.success("Welcome back!", { position: "top-right" });
      setTimeout(() => {
        navigate(data.role === "admin" ? "/admin" : "/dashboard");
      }, 1200);
    }
  }, [isError, isSuccess, loginError, data, navigate]);

  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center px-4">
      <ToastContainer />
      <div className="bg-white shadow-lg rounded-lg max-w-md w-full p-8 space-y-6">
        <h1 className="text-3xl font-semibold text-center">Sign In</h1>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <InputField
            label="Email Address"
            name={"email"}
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              const val = e.target.value;
              setEmail(val);
              if (formError && validateEmail(val)) setFormError("");
            }}
            error={formError.includes("email")}
          />
          <InputField
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (formError && e.target.value) setFormError("");
            }}
            error={formError.includes("fields")}
          />
          {formError && <p className="text-red-500 text-sm">{formError}</p>}
          <Button type="submit" loading={isPending} full>
            {isPending ? "Signing In..." : "Sign In"}
          </Button>
        </form>
        <p className="text-center text-gray-500 text-sm">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-600 hover:underline">
            Sign Up
          </Link>
        </p>

        <div className="flex items-center justify-center space-x-3">
          <span className="h-px bg-gray-300 flex-grow" />
          <span className="text-gray-500 text-sm">OR</span>
          <span className="h-px bg-gray-300 flex-grow" />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <SocialButton provider="facebook" />
          <SocialButton provider="google" />
          <SocialButton provider="microsoft" />
        </div>
      </div>
    </div>
  );
};

export default Login;
