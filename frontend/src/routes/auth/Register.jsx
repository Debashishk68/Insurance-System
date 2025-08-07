import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import SocialButton from "../../components/SocialButton";
import InputField from "../../components/InputField";
import Button from "../../components/Button";
import { useRegisterUser } from "../../hooks/useAuth";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Register = () => {
  const [formError, setFormError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();
  const { mutate: register, isPending, isError, isSuccess, error: registerError, data } = useRegisterUser();

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, password, confirmPassword } = formData;

    if (!name || !email || !password || !confirmPassword) {
      return setFormError("All fields are required.");
    }

    if (!validateEmail(email)) {
      return setFormError("Please enter a valid email.");
    }

    if (password !== confirmPassword) {
      return setFormError("Passwords do not match.");
    }

    setFormError("");
    register({ name, email, password });
  };

  useEffect(() => {
    if (isError) {
      toast.error(
        registerError?.response?.data?.message || registerError?.message || "Registration failed",
        { position: "top-right" }
      );
    }

    if (isSuccess && data) {
      toast.success("Account created successfully!", { position: "top-right" });
      setTimeout(() => navigate("/dashboard"), 1200);
    }
  }, [isError, isSuccess, registerError, data, navigate]);

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (formError) setFormError("");
  };

  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center px-4">
      <ToastContainer />
      <div className="bg-white shadow-lg rounded-lg max-w-md w-full p-8 space-y-6">
        <h1 className="text-3xl font-semibold text-center">Create Account</h1>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <InputField
            label="Full Name"
            type="text"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange("name")}
            error={formError.includes("required")}
          />
          <InputField
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange("email")}
            error={formError.includes("email")}
          />
          <InputField
            label="Password"
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange("password")}
            error={formError.includes("required")}
          />
          <InputField
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            value={formData.confirmPassword}
            onChange={handleChange("confirmPassword")}
            error={formError.includes("match")}
          />
          {formError && <p className="text-red-500 text-sm">{formError}</p>}
          <Button type="submit" loading={isPending} full>
            {isPending ? "Creating Account..." : "Sign Up"}
          </Button>
        </form>

        <p className="text-center text-gray-500 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Sign In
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

export default Register;
