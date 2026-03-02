import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; // Link để chuyển sang trang register riêng
import axiosClient from "../api/axiosClient";
import authApi from "../api/authApi";

export default function Login() {
  const navigate = useNavigate();
  const [loginForm, setLoginForm] = useState({
      email: '',
      password: ''
    });

  const handleChange = (e) => {
    const {name, value} = e.target;
    setLoginForm({
      ...loginForm,
      [name]: value
    })
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await authApi.login(loginForm);
      if (res.status === 200 || res.status === 201) {
        localStorage.setItem("token", res.data.token);
        alert("Đăng nhập thành công");
        navigate("/databoard")
      }
    } catch (error) {
      console.error("Lỗi đăng ký:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Có lỗi xảy ra khi đăng ký");
    } finally {
      setLoginForm({
          email:'',
          password:''
      })
    }
  }

  return (
    <div className="min-h-screen bg-[#f7f7f5] flex items-center justify-center p-4 font-sans text-gray-800 shadow-sm">
      <div className="bg-white w-full max-w-[360px] p-8 rounded-[20px] shadow-sm border border-gray-100">
        
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-6 text-blue-600 font-bold text-xl">
          <div className="w-6 h-6 bg-[#3d7edb] rounded-full flex items-center justify-center text-white text-[10px]">
            TF
          </div>
          <span className="text-gray-800 tracking-tight">TaskFlow</span>
        </div>

        {/* Title cố định */}
        <h2 className="text-center text-xl font-medium mb-6 text-gray-900">
          Login to TaskFlow
        </h2>

        {/* FORM */}
        <form onSubmit={handleLogin} className="flex flex-col gap-4">

          {/* Email */}
          <div>
            <label className="text-sm text-gray-800 font-medium mb-1 block">Email</label>
            <input
              type="email"
              name="email"
              value={loginForm.email}
              placeholder="email"
              onChange={handleChange}
              className="w-full bg-[#efeee8] rounded-md p-2.5 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-[#2f7373]/50 transition-all"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-gray-800 font-medium mb-1 block">Password</label>
            <input
              type="password"
              name="password"
              value={loginForm.password}
              onChange={handleChange}
              placeholder="••••••••••"
              className="w-full bg-[#efeee8] rounded-md p-2.5 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-[#2f7373]/50 transition-all tracking-widest"
              required
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit"
            className="w-full bg-[#2a7373] text-white py-2.5 rounded-md font-medium mt-2 hover:bg-[#225c5c] transition-colors shadow-sm"
          >
            Login
          </button>

          {/* Link chuyển sang trang Register riêng */}
          <div className="text-center text-sm text-gray-600 mt-2">
            Don't have an account?{" "}
            <Link 
              to="/register" 
              className="text-[#2a7373] font-medium hover:underline"
            >
              Sign Up
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}