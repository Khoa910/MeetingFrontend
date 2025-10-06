// components/ResetPassword.js
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import LoginImage from '../../assets/bg-login.png';

const ResetPassword = () => {
  const [formData, setFormData] = useState({
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordStrength, setPasswordStrength] = useState({
    hasMinLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
    hasSpecialChar: false
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState({
    newPassword: false,
    confirmPassword: false
  });

  const location = useLocation();
  const navigate = useNavigate();
  
  // Lấy email từ state navigation (nếu có)
  const email = location.state?.email || '';

  useEffect(() => {
    // Kiểm tra độ mạnh mật khẩu
    const strength = {
      hasMinLength: formData.newPassword.length >= 8,
      hasUpperCase: /[A-Z]/.test(formData.newPassword),
      hasLowerCase: /[a-z]/.test(formData.newPassword),
      hasNumber: /[0-9]/.test(formData.newPassword),
      hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(formData.newPassword)
    };
    setPasswordStrength(strength);
  }, [formData.newPassword]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const togglePasswordVisibility = (field) => {
    setShowPassword(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (formData.newPassword !== formData.confirmPassword) {
      alert('Mật khẩu xác nhận không khớp!');
      return;
    }

    if (!passwordStrength.hasMinLength || !passwordStrength.hasUpperCase || 
        !passwordStrength.hasLowerCase || !passwordStrength.hasNumber) {
      alert('Mật khẩu không đủ mạnh. Vui lòng kiểm tra các yêu cầu bên dưới.');
      return;
    }

    // Xử lý đổi mật khẩu
    console.log('Reset password for:', email, formData);
    setIsSubmitted(true);
  };

  const handleBackToLogin = () => {
    navigate('/sign-in');
  };

  const getPasswordStrengthScore = () => {
    const checks = Object.values(passwordStrength);
    const passedChecks = checks.filter(Boolean).length;
    return (passedChecks / checks.length) * 100;
  };

  const getStrengthColor = () => {
    const score = getPasswordStrengthScore();
    if (score < 40) return 'bg-red-500';
    if (score < 80) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getStrengthText = () => {
    const score = getPasswordStrengthScore();
    if (score < 40) return 'Yếu';
    if (score < 80) return 'Trung bình';
    return 'Mạnh';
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
      <div className="w-full max-w-6xl bg-white/10 backdrop-blur-lg rounded-[40px] shadow-2xl border border-white/20 overflow-hidden flex">
        
        {/* Sidebar công ty - chiếm 1/3 */}
        <div className="flex flex-col justify-between w-1/3 p-8 text-white bg-gradient-to-br from-blue-600/90 to-purple-700/90 backdrop-blur-md">
          <div>
            <div className="flex items-center mb-8 space-x-3">
              <div className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-xl backdrop-blur-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold">TechCorp</h1>
            </div>
            
            <h2 className="mb-4 text-3xl font-bold">Đặt Lại Mật Khẩu</h2>
            <p className="leading-relaxed text-blue-100">
              {email && `Đang đặt lại mật khẩu cho: ${email}`}
              {!email && 'Tạo mật khẩu mới an toàn để bảo vệ tài khoản của bạn.'}
            </p>
          </div>

          <div className="space-y-3 text-sm text-blue-200">
            <div className="flex items-start space-x-2">
              <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span>Mật khẩu phải có ít nhất 8 ký tự</span>
            </div>
            <div className="flex items-start space-x-2">
              <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>Kết hợp chữ hoa, chữ thường và số</span>
            </div>
            <div className="flex items-start space-x-2">
              <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>Có thể thêm ký tự đặc biệt để tăng độ mạnh</span>
            </div>
          </div>
        </div>

        {/* Phần form - chiếm 2/3 */}
        <div className="flex items-center justify-center w-2/3 p-8">
          <div className="relative w-full max-w-md">
            
            {/* Background shapes */}
            <div className="absolute w-16 h-16 rounded-full -top-6 -left-6 bg-gradient-to-r from-blue-400 to-purple-500 opacity-70 animate-pulse"></div>
            <div className="absolute w-12 h-12 rounded-full -bottom-6 -right-6 bg-gradient-to-r from-pink-400 to-red-500 opacity-70 animate-pulse"></div>
            
            {/* Glass form container */}
            <div className="relative border shadow-xl bg-white/20 backdrop-blur-lg rounded-2xl border-white/30">
              <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-white/10 rounded-2xl"></div>
              
              <div className="relative z-10 p-8">
                {!isSubmitted ? (
                  <>
                    <div className="mb-6 text-center">
                      <h2 className="text-2xl font-bold text-gray-800">Đặt Lại Mật Khẩu</h2>
                      <p className="mt-1 text-sm text-gray-600">
                        {email ? `Tài khoản: ${email}` : 'Tạo mật khẩu mới cho tài khoản của bạn'}
                      </p>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-4">
                      {/* New Password */}
                      <div className="relative">
                        <input
                          type={showPassword.newPassword ? "text" : "password"}
                          name="newPassword"
                          value={formData.newPassword}
                          onChange={handleChange}
                          placeholder="Mật khẩu mới"
                          className="w-full px-4 py-3 pl-12 pr-12 text-gray-800 placeholder-gray-600 transition-all duration-300 border rounded-lg bg-white/50 backdrop-blur-sm border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                          required
                        />
                        <span className="absolute text-gray-500 transform -translate-y-1/2 left-4 top-1/2">
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                          </svg>
                        </span>
                        <button
                          type="button"
                          onClick={() => togglePasswordVisibility('newPassword')}
                          className="absolute text-gray-500 transition-colors duration-300 transform -translate-y-1/2 right-4 top-1/2 hover:text-gray-700"
                        >
                          {showPassword.newPassword ? (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                            </svg>
                          ) : (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          )}
                        </button>
                      </div>

                      {/* Password Strength Indicator */}
                      {formData.newPassword && (
                        <div className="p-4 space-y-3 rounded-lg bg-white/30 backdrop-blur-sm">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-700">Độ mạnh mật khẩu:</span>
                            <span className={`text-sm font-bold ${getStrengthColor().replace('bg-', 'text-')}`}>
                              {getStrengthText()}
                            </span>
                          </div>
                          <div className="w-full h-2 bg-gray-200 rounded-full">
                            <div 
                              className={`h-2 rounded-full transition-all duration-300 ${getStrengthColor()}`}
                              style={{ width: `${getPasswordStrengthScore()}%` }}
                            ></div>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className={`flex items-center space-x-1 ${passwordStrength.hasMinLength ? 'text-green-600' : 'text-gray-500'}`}>
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d={passwordStrength.hasMinLength ? "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" : "M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"} clipRule="evenodd" />
                              </svg>
                              <span>≥ 8 ký tự</span>
                            </div>
                            <div className={`flex items-center space-x-1 ${passwordStrength.hasUpperCase ? 'text-green-600' : 'text-gray-500'}`}>
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d={passwordStrength.hasUpperCase ? "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" : "M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"} clipRule="evenodd" />
                              </svg>
                              <span>Chữ hoa (A-Z)</span>
                            </div>
                            <div className={`flex items-center space-x-1 ${passwordStrength.hasLowerCase ? 'text-green-600' : 'text-gray-500'}`}>
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d={passwordStrength.hasLowerCase ? "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" : "M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"} clipRule="evenodd" />
                              </svg>
                              <span>Chữ thường (a-z)</span>
                            </div>
                            <div className={`flex items-center space-x-1 ${passwordStrength.hasNumber ? 'text-green-600' : 'text-gray-500'}`}>
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d={passwordStrength.hasNumber ? "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" : "M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"} clipRule="evenodd" />
                              </svg>
                              <span>Số (0-9)</span>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {/* Confirm Password */}
                      <div className="relative">
                        <input
                          type={showPassword.confirmPassword ? "text" : "password"}
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          placeholder="Xác nhận mật khẩu mới"
                          className="w-full px-4 py-3 pl-12 pr-12 text-gray-800 placeholder-gray-600 transition-all duration-300 border rounded-lg bg-white/50 backdrop-blur-sm border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                          required
                        />
                        <span className="absolute text-gray-500 transform -translate-y-1/2 left-4 top-1/2">
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </span>
                        <button
                          type="button"
                          onClick={() => togglePasswordVisibility('confirmPassword')}
                          className="absolute text-gray-500 transition-colors duration-300 transform -translate-y-1/2 right-4 top-1/2 hover:text-gray-700"
                        >
                          {showPassword.confirmPassword ? (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                            </svg>
                          ) : (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          )}
                        </button>
                      </div>

                      {/* Password Match Indicator */}
                      {formData.confirmPassword && (
                        <div className={`flex items-center space-x-2 text-sm ${
                          formData.newPassword === formData.confirmPassword ? 'text-green-600' : 'text-red-600'
                        }`}>
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d={
                              formData.newPassword === formData.confirmPassword 
                                ? "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                : "M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                            } clipRule="evenodd" />
                          </svg>
                          <span>
                            {formData.newPassword === formData.confirmPassword 
                              ? 'Mật khẩu khớp' 
                              : 'Mật khẩu không khớp'}
                          </span>
                        </div>
                      )}
                      
                      <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                        disabled={!formData.newPassword || !formData.confirmPassword}
                      >
                        Đặt Lại Mật Khẩu
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="text-center">
                    <div className="flex items-center justify-center w-20 h-20 mx-auto mb-4 bg-green-100 rounded-full">
                      <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-gray-800">Đặt lại mật khẩu thành công!</h3>
                    <p className="mb-6 text-gray-600">
                      Mật khẩu cho tài khoản <strong>{email}</strong> đã được thay đổi thành công.
                    </p>
                    <button
                      onClick={handleBackToLogin}
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg"
                    >
                      Đăng Nhập Ngay
                    </button>
                  </div>
                )}

                {/* Link quay lại login */}
                {!isSubmitted && (
                  <div className="mt-6 text-center">
                    <button
                      onClick={handleBackToLogin}
                      className="text-sm font-medium text-blue-500 transition-colors duration-300 hover:text-blue-600"
                    >
                      ← Quay lại trang đăng nhập
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;