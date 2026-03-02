import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import authApi from "../api/authApi";

export default function Register() {
  const [registerForm, setRegisterForm] = useState({
    name:'',
    email:'',
    password:'',
    confirm_password:''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const {name, value} = e.target;
    setRegisterForm({
      ...registerForm,
      [name]: value,
    });
    console.log(registerForm);
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    if (registerForm.password !== registerForm.confirm_password) {
      alert("Mật khẩu không khớp");
      return;
    }

    try {
      const res = await authApi.register(registerForm);
      console.log(res.status);
      
      if (res.status === 200 || res.status === 201) {
        alert('Đăng kí thành công');
        navigate("/login")
      }
    } catch (error) {
      console.error("Lỗi đăng ký:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Có lỗi xảy ra khi đăng ký");
    } 
    finally {
      setRegisterForm({
          name:'',
          email:'',
          password:'',
          confirm_password:''
      })
    }
  }

  return (
    <div className="min-h-screen bg-[#f7f7f5] flex items-center justify-center p-4 font-sans text-gray-800">
      <div className="bg-white w-full max-w-[360px] p-8 rounded-[20px] shadow-sm border border-gray-100">
        
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-6 text-blue-600 font-bold text-xl">
          <div className="w-6 h-6 bg-[#3d7edb] rounded-full flex items-center justify-center text-white text-[10px]">
            TF
          </div>
          <span className="text-gray-800 tracking-tight">TaskFlow</span>
        </div>

        {/* Title */}
        <h2 className="text-center text-xl font-medium mb-6 text-gray-900">
          Create a TaskFlow Account
        </h2>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {/* Form Register: Full Name */}
            <div>
              <label className="text-sm text-gray-800 font-medium mb-1 block">Full Name</label>
              <input
                type="text"
                name="name"
                value={registerForm.name}
                placeholder="Username"
                onChange={handleChange}
                className="w-full bg-[#efeee8] rounded-md p-2.5 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-[#2f7373]/50 transition-all"
              />
            </div>

          {/* Email */}
          <div>
            <label className="text-sm text-gray-800 font-medium mb-1 block">Email</label>
            <input
              type="email"
              name="email"
              value={registerForm.email}
              placeholder="Email"
              onChange={handleChange}
              className="w-full bg-[#efeee8] rounded-md p-2.5 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-[#2f7373]/50 transition-all"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-gray-800 font-medium mb-1 block">Password</label>
            <input
              type="password"
              name="password"
              value={registerForm.password}
              placeholder="Password"
              onChange={handleChange}
              className="w-full bg-[#efeee8] rounded-md p-2.5 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-[#2f7373]/50 transition-all tracking-widest"
            />
          </div>
            <div>
              <input
                type="password"
                name="confirm_password"
                value={registerForm.confirm_password}
                placeholder="Confirm Password"
                onChange={handleChange}
                className="w-full bg-[#efeee8] rounded-md p-2.5 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-[#2f7373]/50 transition-all"
              />
            </div>

          
            <div className="mt-1">
              <label className="flex items-start gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 mt-0.5 rounded border-gray-300 text-[#2f7373] focus:ring-[#2f7373]" />
                <span className="text-xs text-gray-600 leading-tight">
                  I agree to the <a href="#" className="text-[#2a7373] hover:underline">Terms of Service</a> and <a href="#" className="text-[#2a7373] hover:underline">Privacy Policy</a>
                </span>
              </label>
            </div>

          <button type="submit" className="w-full bg-[#2a7373] text-white py-2.5 rounded-md font-medium mt-2 hover:bg-[#225c5c] transition-colors">
            Register
          </button>

          {/* Toggle link */}
          <div className="text-center text-sm text-gray-600 mt-2">
            Already have an account?
            <Link 
              to="/login" 
              className="text-[#2a7373] font-medium hover:underline"
            >
              Login
            </Link>
          </div>

        </form>
      </div>
    </div>
  );
}