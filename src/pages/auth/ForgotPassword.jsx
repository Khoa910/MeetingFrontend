import emailjs from 'emailjs-com';
import React, { useState, useRef, useEffect } from 'react';
import LoginImage from '../../assets/bg-login.png';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
  const [currentStep, setCurrentStep] = useState(1);
  const [generatedCode, setGeneratedCode] = useState('');
  const [timer, setTimer] = useState(300);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  // Generate random 6-digit code
  const generateVerificationCode = () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedCode(code);
    return code;
  };

  // Timer countdown
  useEffect(() => {
    if (currentStep === 2 && timer > 0) {
      const countdown = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(countdown);
    }
  }, [currentStep, timer]);

  const handleSubmitEmail = (e) => {
    e.preventDefault();
    // Generate and send verification code
    const code = generateVerificationCode();
    console.log('Verification code for', email, ':', code);
    
    // Simulate sending email
    setCurrentStep(2);
    setTimer(300); // Reset timer to 5 minutes
  };

  const handleCodeChange = (index, value) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newCode = [...verificationCode];
      newCode[index] = value;
      setVerificationCode(newCode);

      // Auto focus next input
      if (value && index < 5) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !verificationCode[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text');
    if (/^\d{6}$/.test(pasteData)) {
      const digits = pasteData.split('');
      setVerificationCode(digits);
      inputRefs.current[5].focus();
    }
  };

  const handleVerifyCode = (e) => {
    e.preventDefault();
    const enteredCode = verificationCode.join('');
    
    if (enteredCode === generatedCode) {
      setCurrentStep(3);
    } else {
      alert('Mã xác thực không đúng. Vui lòng thử lại.');
    }
  };

  const handleResendCode = () => {
    const newCode = generateVerificationCode();
    console.log('New verification code:', newCode);
    setTimer(300); // Reset timer to 5 minutes
    setVerificationCode(['', '', '', '', '', '']);
    inputRefs.current[0].focus();
  };

  const handleBackToLogin = () => {
    window.history.back();
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

//ForgotPassword.js - Updated
    const sendVerificationEmail = async (email, code) => {
    try {
        const result = await emailjs.send(
        'service_abc123', // Lấy từ EmailJS dashboard
        'template_xyz789', 
        {
            to_email: email,
            verification_code: code,
            company_name: 'TechCorp'
        },
        'public_key_abc123' // Public key, an toàn để dùng ở frontend
        );
        
        return { success: true };
    } catch (error) {
        console.error('EmailJS Error:', error);
        return { success: false, error: 'Không thể gửi email. Vui lòng thử lại.' };
    }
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
      <div className="w-full max-w-6xl bg-white/10 backdrop-blur-lg rounded-[40px] shadow-2xl border border-white/20 overflow-hidden flex">
        
        {/* Sidebar công ty - chiếm 1/3 */}
        <div className="w-1/3 bg-gradient-to-br from-blue-600/90 to-purple-700/90 backdrop-blur-md p-8 flex flex-col justify-between text-white">
          <div>
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold">TechCorp</h1>
            </div>
            
            <h2 className="text-3xl font-bold mb-4">
              {currentStep === 1 && 'Khôi phục mật khẩu'}
              {currentStep === 2 && 'Xác thực mã bảo mật'}
              {currentStep === 3 && 'Xác thực thành công'}
            </h2>
            <p className="text-blue-100 leading-relaxed">
              {currentStep === 1 && 'Chúng tôi sẽ gửi mã xác thực 6 số đến email của bạn để đảm bảo tính bảo mật.'}
              {currentStep === 2 && 'Vui lòng nhập mã xác thực 6 số đã được gửi đến email của bạn.'}
              {currentStep === 3 && 'Xác thực thành công! Bạn có thể tiếp tục đặt lại mật khẩu mới.'}
            </p>
          </div>

          <div className="space-y-2 text-blue-200 text-sm">
            {currentStep === 2 && (
              <>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Mã có hiệu lực trong: {formatTime(timer)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Không chia sẻ mã với người khác</span>
                </div>
              </>
            )}
            {currentStep !== 2 && (
              <>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>Bảo mật tuyệt đối thông tin</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Hỗ trợ 24/7 từ đội ngũ kỹ thuật</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Phần form - chiếm 2/3 */}
        <div className="w-2/3 p-8 flex items-center justify-center">
          <div className="w-full max-w-md relative">
            
            {/* Background shapes */}
            <div className="absolute -top-6 -left-6 w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-70 animate-pulse"></div>
            <div className="absolute -bottom-6 -right-6 w-12 h-12 bg-gradient-to-r from-pink-400 to-red-500 rounded-full opacity-70 animate-pulse"></div>
            
            {/* Glass form container */}
            <div className="relative bg-white/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30">
              <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-white/10 rounded-2xl"></div>
              
              <div className="relative z-10 p-8">
                {/* Step 1: Email Input */}
                {currentStep === 1 && (
                  <>
                    <div className="text-center mb-6">
                      <h2 className="text-2xl font-bold text-gray-800">Quên Mật Khẩu</h2>
                      <p className="text-gray-600 mt-1 text-sm">Nhập email để nhận mã xác thực</p>
                    </div>
                    
                    <form onSubmit={handleSubmitEmail} className="space-y-6">
                      <div className="relative">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Email đăng ký tài khoản"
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
                      
                      <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg"
                      >
                        Gửi Mã Xác Thực
                      </button>
                    </form>
                  </>
                )}

                {/* Step 2: Verification Code Input */}
                {currentStep === 2 && (
                  <>
                    <div className="text-center mb-6">
                      <h2 className="text-2xl font-bold text-gray-800">Xác Thực Mã</h2>
                      <p className="text-gray-600 mt-1 text-sm">
                        Nhập mã 6 số đã gửi đến <strong>{email}</strong>
                      </p>
                      <div className="mt-2 text-sm text-orange-600 font-medium">
                        Thời gian còn lại: {formatTime(timer)}
                      </div>
                    </div>
                    
                    <form onSubmit={handleVerifyCode} className="space-y-6">
                      <div className="flex justify-center space-x-2">
                        {verificationCode.map((digit, index) => (
                          <input
                            key={index}
                            ref={(el) => (inputRefs.current[index] = el)}
                            type="text"
                            value={digit}
                            onChange={(e) => handleCodeChange(index, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(index, e)}
                            onPaste={handlePaste}
                            maxLength={1}
                            className="w-12 h-12 text-center text-xl font-bold bg-white/50 backdrop-blur-sm rounded-lg border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent text-gray-800 transition-all duration-300"
                            required
                          />
                        ))}
                      </div>
                      
                      <div className="text-center">
                        <button
                          type="submit"
                          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg mb-4"
                        >
                          Xác Thực
                        </button>
                        
                        <button
                          type="button"
                          onClick={handleResendCode}
                          disabled={timer > 240} // Can resend after 1 minute
                          className={`text-sm ${
                            timer > 240 
                              ? 'text-gray-400 cursor-not-allowed' 
                              : 'text-blue-500 hover:text-blue-600 transition-colors duration-300'
                          }`}
                        >
                          Gửi lại mã {timer > 240 && `(${formatTime(timer - 240)})`}
                        </button>
                      </div>
                    </form>
                  </>
                )}

                {/* Step 3: Success */}
                {currentStep === 3 && (
                  <div className="text-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Xác thực thành công!</h3>
                    <p className="text-gray-600 mb-6">
                      Email <strong>{email}</strong> đã được xác thực. Bạn có thể tiếp tục đặt lại mật khẩu.
                    </p>
                    
                    <div className="space-y-3">
                        <button
                            onClick={() => navigate('/reset-password', { state: { email } })}
                            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg"
                        >
                            Đặt Lại Mật Khẩu
                        </button>
                      
                      <button
                        onClick={handleBackToLogin}
                        className="w-full bg-gradient-to-r from-gray-500 to-gray-600 text-white py-3 rounded-lg font-medium hover:from-gray-600 hover:to-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg"
                      >
                        Quay lại Đăng Nhập
                      </button>
                    </div>
                  </div>
                )}

                {/* Link quay lại login (only show in step 1) */}
                {currentStep === 1 && (
                  <div className="mt-6 text-center">
                    <button
                      onClick={handleBackToLogin}
                      className="text-blue-500 font-medium hover:text-blue-600 transition-colors duration-300 text-sm"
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

export default ForgotPassword;