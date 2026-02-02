import React, { useState } from "react";
import foodImg from "../assets/foodlogin.jpg";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState("");
  const [success, setSuccess] = useState("");
  const navi = useNavigate()

  // handle input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors("");
  };

  // submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setErrors("All fields are required");
      return;
    }

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      setErrors("No account found. Please register first.");
      return;
    }

    if (
      storedUser.email === formData.email &&
      storedUser.password === formData.password
    ) {
      setSuccess("Login successful ");
      setErrors("");
      const token = "jhgkghjgjasg.k"; //

      
      localStorage.setItem("token", token);

      localStorage.setItem("isAuth", true);
      setTimeout(() => {
        navi("/menu")
      }, 500);


    } else {
      setErrors("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center
     bg-[oklch(90.5%_0.182_98.111)] px-4">

      <div className="flex flex-col lg:flex-row items-center gap-8
      p-6 lg:p-10 rounded-3xl 
      bg-white/40 backdrop-blur-md
      shadow-[8px_8px_16px_#c8d0d8,-8px_-8px_16px_black]
      max-w-5xl w-full">

        {/* LEFT IMAGE */}
        <div className="hidden lg:flex items-center justify-center w-1/2">
          <img
            src={foodImg}
            alt="Food"
            className="max-h-[500px] w-full object-contain drop-shadow-2xl"
          />
        </div>

        {/* LOGIN CARD */}
        <form
          onSubmit={handleSubmit}
          className="w-full lg:w-1/2 max-w-[380px]
          p-6 sm:p-8 rounded-2xl bg-[#eef2f3]
          shadow-[8px_8px_16px_#c8d0d8,-8px_-8px_16px_#ffffff]"
        >
          <div className="text-center mb-8">
            <span className="px-12 py-2 rounded-xl text-gray-700 font-bold
            shadow-[4px_4px_8px_#c8d0d8,-4px_-4px_8px_#ffffff]">
              Welcome Again
            </span>
          </div>

          <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
            Login
          </h2>

          {/* Email */}
          <div className="mb-4">
            <label className="text-gray-600 text-sm font-bold">
              Enter Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full mt-1 px-4 py-3 rounded-xl bg-[#eef2f3]
              text-gray-700 outline-none
              shadow-[inset_4px_4px_8px_#c8d0d8,inset_-4px_-4px_8px_#ffffff]"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="text-gray-600 text-sm font-bold">
              Enter Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full mt-1 px-4 py-3 rounded-xl bg-[#eef2f3]
              text-gray-700 outline-none
              shadow-[inset_4px_4px_8px_#c8d0d8,inset_-4px_-4px_8px_#ffffff]"
            />
          </div>

          {/* Errors */}
          {errors && (
            <p className="text-red-500 text-sm text-center mb-3">
              {errors}
            </p>
          )}

          {/* Success */}
          {success && (
            <p className="text-green-600 text-sm text-center mb-3">
              {success}
            </p>
          )}

          {/* Button */}
          <button
            type="submit"
            className="block mx-auto w-full sm:w-[200px] py-3 rounded-xl
            font-semibold text-gray-700 transition-all
            hover:scale-105
            shadow-[4px_4px_8px_#c8d0d8,-4px_-4px_8px_#ffffff]
            active:scale-95
            active:shadow-[inset_4px_4px_8px_#c8d0d8,inset_-4px_-4px_8px_#ffffff]"
          >
            Login
          </button>

          {/* OR */}
          <p className="text-center text-sm text-gray-500 mt-4">
            Register here
            <Link to="/register">
              <span className="text-orange-500 cursor-pointer p-2">
                Register
              </span>
            </Link>

          </p>

          {/* Social */}
          {/* <div className="flex justify-center gap-5">
            {["G", "f", "Git"].map((icon, i) => (
              <div
                key={i}
                className="w-12 h-12 flex items-center justify-center
                rounded-full text-xl cursor-pointer
                shadow-[4px_4px_8px_#c8d0d8,-4px_-4px_8px_#ffffff]
                active:shadow-[inset_4px_4px_8px_#c8d0d8,inset_-4px_-4px_8px_#ffffff]"
              >
                {icon}
              </div>
            ))}
          </div> */}
        </form>
      </div>
    </div>
  );
};

export default Login;
