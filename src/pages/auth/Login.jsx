// components/GlassLoginForm.js
import React, { useState } from 'react';
import LoginImage from '../../assets/bg-login.png';
import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password, rememberMe });
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        backgroundImage: `url(${LoginImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Main container với layout flex */}
      <div className="w-full max-w-6xl bg-white/10 backdrop-blur-lg rounded-[40px] shadow-2xl border border-white/20 overflow-hidden flex">
        
        {/* Sidebar công ty - chiếm 1/3 */}
        <div className="w-1/3 bg-gradient-to-br from-blue-600/90 to-purple-700/90 backdrop-blur-md p-8 flex flex-col justify-between text-white">
          {/* Logo và tên công ty */}
          <div>
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold">TechCorp</h1>
            </div>
            
            <h2 className="text-3xl font-bold mb-4">Chào mừng trở lại</h2>
            <p className="text-blue-100 leading-relaxed">
              Hệ thống quản lý lịch họp thông minh. Đăng nhập để truy cập vào tất cả tính năng.
            </p>
          </div>

          {/* Thông tin footer sidebar */}
          {/* <div className="space-y-2 text-blue-200 text-sm">
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a2 2 0 01-2-2v-1" />
              </svg>
              <span>Hỗ trợ 24/7</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span>Bảo mật tuyệt đối</span>
            </div>
          </div> */}
        </div>

        {/* Phần login form - chiếm 2/3 */}
        <div className="w-2/3 p-12 flex items-center justify-center">
          <div className="w-full max-w-md">
            {/* Background shapes cho form */}
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-70 animate-pulse"></div>
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-gradient-to-r from-pink-400 to-red-500 rounded-full opacity-70 animate-pulse"></div>
            
            {/* Glass form container */}
            <div className="relative bg-white/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-white/10"></div>
              
              <div className="relative z-10 p-8">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-800">Đăng Nhập</h2>
                  <p className="text-gray-600 mt-2">Vui lòng đăng nhập vào tài khoản của bạn</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address"
                      className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm rounded-lg border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent text-gray-800 placeholder-gray-600 transition-all duration-300 pl-12"
                      required
                    />
                    <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </span>
                  </div>
                  
                  <div className="relative">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                      className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm rounded-lg border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent text-gray-800 placeholder-gray-600 transition-all duration-300 pl-12"
                      required
                    />
                    <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                      </svg>
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="remember"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300 rounded"
                      />
                      <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                        Ghi nhớ
                      </label>
                    </div>

                    <Link to="/forgot-password" className="text-sm text-blue-500 hover:text-blue-600 transition-colors duration-300">
                      Quên mật khẩu?
                    </Link>
                  </div>
                  
                  <Link to="/" className="block w-full">
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg"
                    >
                        Đăng Nhập
                    </button>
                  </Link>
                </form>

                {/* Footer form */}
                {/* <div className="mt-8 text-center">
                  <p className="text-gray-600 text-sm">
                    Chưa có tài khoản?{' '}
                    <a href="#" className="text-blue-500 font-medium hover:text-blue-600 transition-colors duration-300">
                      Đăng ký ngay
                    </a>
                  </p>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;