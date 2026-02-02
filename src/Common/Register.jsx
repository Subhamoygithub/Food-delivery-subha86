import React, { useState } from "react";
import foodImg from "../assets/foodlogin.jpg";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const navi = useNavigate()

  // 🔹 Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // remove error while typing
    setErrors({ ...errors, [name]: "" });
  };

  // 🔹 Validation logic
  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 🔹 Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    // save user (demo)
    localStorage.setItem("user", JSON.stringify(formData));

    setSuccess("Account created successfully 🎉");
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    navi("/login")
  };

  return (
    <div className="min-h-screen flex items-center justify-center 
      bg-gradient-to-br from-orange-100 via-amber-50 to-lime-100 px-4">

      <div className="flex flex-col lg:flex-row items-center gap-8
        p-6 lg:p-5 rounded-3xl
        bg-white/40 backdrop-blur-md
        shadow-[8px_8px_16px_#c8d0d8,-8px_-8px_16px_#ffffff]
        max-w-5xl w-full">

        {/* LEFT IMAGE */}
        <div className="hidden lg:flex w-1/2 justify-center">
          <img
            src={foodImg}
            alt="Food"
            className="max-h-[520px] w-full object-contain rounded-2xl
            drop-shadow-[0_20px_35px_rgba(0,0,0,0.25)]"
          />
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="w-full lg:w-1/2 max-w-[380px]
          p-6 sm:p-8 rounded-2xl bg-[#eef2f3]
          shadow-[8px_8px_16px_#c8d0d8,-8px_-8px_16px_#ffffff]"
        >
          <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
            Create Account
          </h2>

          {/* Name */}
          <InputField
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
          />

          {/* Email */}
          <InputField
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
          />

          {/* Password */}
          <InputField
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
          />

          {/* Confirm Password */}
          <InputField
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
          />

          {/* Success Message */}
          {success && (
            <p className="text-green-600 text-sm text-center mb-3">
              {success}
            </p>
          )}

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-gray-700
            transition-all duration-200
            hover:scale-105
            shadow-[4px_4px_8px_#c8d0d8,-4px_-4px_8px_#ffffff]
            active:scale-95
            active:shadow-[inset_4px_4px_8px_#c8d0d8,inset_-4px_-4px_8px_#ffffff]"
          >
            Register
          </button>

          <p className="text-center text-sm text-gray-500 mt-4">
            Already have an account?{" "}
            <Link to="/login">
            <span className="text-orange-500 cursor-pointer">
              Login
            </span>
            </Link>
            
          </p>
        </form>
      </div>
    </div>
  );
};

// 🔹 Reusable Input Component
const InputField = ({
  label,
  type = "text",
  name,
  value,
  onChange,
  error,
}) => (
  <div className="mb-4">
    <label className="text-gray-600 text-sm font-bold">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className={`w-full mt-1 px-4 py-3 rounded-xl bg-[#eef2f3]
      outline-none text-gray-700
      shadow-[inset_4px_4px_8px_#c8d0d8,inset_-4px_-4px_8px_#ffffff]
      focus:shadow-[inset_2px_2px_6px_#c8d0d8,inset_-2px_-2px_6px_#ffffff]
      transition-all duration-200`}
    />
    {error && (
      <p className="text-red-500 text-xs mt-1">{error}</p>
    )}
  </div>
);

export default Register;
