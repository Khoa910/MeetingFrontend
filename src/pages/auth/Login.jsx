// components/GlassLoginForm.js
import React, { useState } from 'react';
import LoginImage from '../../assets/bg-login.png';
import { Link, useNavigate, useLocation } from "react-router-dom";
import { employeeAPI } from '../../services/Api'; // Import API
import { useAuth } from '../../services/AuthContext';

const Login = () => {
  const [idEmployee, setIdEmployee] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";


  const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await employeeAPI.getAll();
            const employees = response.data;

            const employee = employees.find(emp => 
                emp.idEmployee === idEmployee && emp.password === password
            );

            if (employee) {
                login(employee, rememberMe);
                navigate(from, { replace: true });
            } else {
                setError('Mã nhân viên hoặc mật khẩu không đúng');
            }
        } catch (error) {
            console.error('Login error:', error);
            setError('Đã có lỗi xảy ra khi đăng nhập');
        } finally {
            setLoading(false);
        }
    };

  return (
    <div 
      className="flex items-center justify-center min-h-screen p-4"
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
        <div className="flex flex-col justify-between w-1/3 p-8 text-white bg-gradient-to-br from-blue-600/90 to-purple-700/90 backdrop-blur-md">
          {/* Logo và tên công ty */}
          <div>
            <div className="flex items-center mb-8 space-x-3">
              <div className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-xl backdrop-blur-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold">TechCorp</h1>
            </div>
            
            <h2 className="mb-4 text-3xl font-bold">Chào mừng trở lại</h2>
            <p className="leading-relaxed text-blue-100">
              Hệ thống quản lý lịch họp thông minh. Đăng nhập để truy cập vào tất cả tính năng.
            </p>
          </div>
        </div>

        {/* Phần login form - chiếm 2/3 */}
        <div className="flex items-center justify-center w-2/3 p-12">
          <div className="w-full max-w-md">
            {/* Background shapes cho form */}
            <div className="absolute w-20 h-20 rounded-full -top-4 -left-4 bg-gradient-to-r from-blue-400 to-purple-500 opacity-70 animate-pulse"></div>
            <div className="absolute w-16 h-16 rounded-full -bottom-4 -right-4 bg-gradient-to-r from-pink-400 to-red-500 opacity-70 animate-pulse"></div>
            
            {/* Glass form container */}
            <div className="relative overflow-hidden border shadow-xl bg-white/20 backdrop-blur-lg rounded-2xl border-white/30">
              <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-white/10"></div>
              
              <div className="relative z-10 p-8">
                <div className="mb-8 text-center">
                  <h2 className="text-3xl font-bold text-gray-800">Đăng Nhập</h2>
                  <p className="mt-2 text-gray-600">Vui lòng đăng nhập vào tài khoản của bạn</p>
                </div>

                {/* Hiển thị lỗi */}
                {error && (
                  <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 border border-red-400 rounded-lg">
                    {error}
                  </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="relative">
                    <input
                      type="text"
                      value={idEmployee}
                      onChange={(e) => setIdEmployee(e.target.value)}
                      placeholder="Mã nhân viên"
                      className="w-full px-4 py-3 pl-12 text-gray-800 placeholder-gray-600 transition-all duration-300 border rounded-lg bg-white/50 backdrop-blur-sm border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                      required
                    />
                    <span className="absolute text-gray-500 transform -translate-y-1/2 left-4 top-1/2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                    </span>
                  </div>
                  
                  <div className="relative">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Mật khẩu"
                      className="w-full px-4 py-3 pl-12 text-gray-800 placeholder-gray-600 transition-all duration-300 border rounded-lg bg-white/50 backdrop-blur-sm border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                      required
                    />
                    <span className="absolute text-gray-500 transform -translate-y-1/2 left-4 top-1/2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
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
                        className="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-blue-400"
                      />
                      <label htmlFor="remember" className="block ml-2 text-sm text-gray-700">
                        Ghi nhớ đăng nhập
                      </label>
                    </div>

                    <Link to="/forgot-password" className="text-sm text-blue-500 transition-colors duration-300 hover:text-blue-600">
                      Quên mật khẩu?
                    </Link>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <div className="flex items-center justify-center">
                        <svg className="w-5 h-5 mr-3 -ml-1 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Đang đăng nhập...
                      </div>
                    ) : (
                      'Đăng Nhập'
                    )}
                  </button>
                </form>

                {/* Demo credentials */}
                {/* <div className="p-4 mt-6 border border-yellow-200 rounded-lg bg-yellow-50">
                  <p className="mb-2 text-sm font-medium text-yellow-800">Tài khoản demo:</p>
                  <div className="space-y-1 text-xs text-yellow-700">
                    <div>Mã NV: <strong>EMP001</strong> - MK: <strong>password123</strong></div>
                    <div>Mã NV: <strong>EMP002</strong> - MK: <strong>pass456</strong></div>
                    <div>Mã NV: <strong>EMP003</strong> - MK: <strong>secret789</strong></div>
                  </div>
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