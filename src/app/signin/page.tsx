"use client";
import React from "react";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#E9FFF7] px-4 py-10 mt-28">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 md:p-10 transform transition-all duration-300 hover:shadow-2xl">
        <div className="w-full">
          {/* Logo/Brand */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-[#2F8D6D] to-[#289976] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-800">Welcome Back</h1>
            <p className="text-gray-600 mt-2">Sign in to your account</p>
          </div>

          {/* Form */}
          <form className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700">
                Email or Mobile Number
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="text"
                  placeholder="Enter your email or mobile number"
                  className="w-full p-4 pl-12 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-[#2F8D6D] focus:border-transparent transition-all duration-300 bg-gray-50 hover:bg-white"
                />
                <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label htmlFor="password" className="block text-sm font-semibold text-gray-700">
                  Password
                </label>
                <a href="#" className="text-sm text-[#2F8D6D] hover:underline transition-colors">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  className="w-full p-4 pl-12 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-[#2F8D6D] focus:border-transparent transition-all duration-300 bg-gray-50 hover:bg-white"
                />
                <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11c0 3.517-1.732 6-4 6s-4-2.483-4-6 1.732-6 4-6 4 2.483 4 6zM12 11V7m0 4h.01"/>
                </svg>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="remember"
                className="w-5 h-5 text-[#2F8D6D] border-gray-300 rounded focus:ring-[#2F8D6D] transition-all"
              />
              <label htmlFor="remember" className="text-sm text-gray-700 cursor-pointer">
                Remember me
              </label>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#2F8D6D] to-[#289976] hover:from-[#289976] hover:to-[#208563] text-white font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Sign In
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Don’t have an account?{' '}
              <a
                href="/signup"
                className="text-[#2F8D6D] font-semibold hover:text-[#289976] transition-colors duration-300"
              >
                Sign up for free
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
