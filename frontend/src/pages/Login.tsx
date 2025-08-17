import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

interface LoginFormData {
  email: string;
  password: string;
}

const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const from = location.state?.from?.pathname || '/dashboard';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>();

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      await login(data.email, data.password);
      toast.success('登入成功！');
      navigate(from, { replace: true });
    } catch (error: any) {
      const message = error.response?.data?.message || '登入失敗，請重試。';
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-paper-texture py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="icon-hand-drawn h-16 w-16 mx-auto mb-6 decoration-doodle">
            <svg
              className="h-10 w-10 text-amber-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
          </div>
          <h2 className="title-hand-drawn text-3xl mb-4">
            登入你的帳戶
          </h2>
          <p className="text-amber-700 text-lg">
            或者{' '}
            <Link
              to="/register"
              className="font-bold text-amber-600 hover:text-amber-700 underline"
            >
              建立新帳戶
            </Link>
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="form-label">
                電子郵件地址
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                {...register('email', {
                  required: '電子郵件是必填項',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: '無效的電子郵件格式',
                  },
                })}
                className={`input ${errors.email ? 'border-red-500' : ''}`}
                placeholder="輸入你的電子郵件"
              />
              {errors.email && (
                <p className="form-error">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="form-label">
                密碼
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  {...register('password', {
                    required: '密碼是必填項',
                    minLength: {
                      value: 8,
                      message: '密碼至少需要8個字符',
                    },
                  })}
                  className={`input pr-12 ${errors.password ? 'border-red-500' : ''}`}
                  placeholder="輸入你的密碼"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-4 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeSlashIcon className="h-5 w-5 text-amber-600" />
                  ) : (
                    <EyeIcon className="h-5 w-5 text-amber-600" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="form-error">{errors.password.message}</p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-amber-800 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-amber-800 font-medium">
                記住我
              </label>
            </div>

            <div className="text-sm">
              <Link
                to="/forgot-password"
                className="font-bold text-amber-600 hover:text-amber-700 underline"
              >
                忘記密碼？
              </Link>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full flex justify-center py-4 text-lg font-bold"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-amber-900"></div>
              ) : (
                '登入'
              )}
            </button>
          </div>

          <div className="text-center">
            <p className="text-amber-700 text-lg">
              還沒有帳戶？{' '}
              <Link
                to="/register"
                className="font-bold text-amber-600 hover:text-amber-700 underline"
              >
                在這裡註冊
              </Link>
            </p>
          </div>
        </form>

        {/* 示範帳戶 */}
        <div className="mt-8 p-6 bg-gradient-to-br from-amber-100 to-yellow-100 rounded-2xl border-2 border-amber-300">
          <h3 className="title-hand-drawn text-lg mb-4 text-center">示範帳戶：</h3>
          <div className="space-y-2 text-sm text-amber-800">
            <div className="flex items-center justify-between">
              <span className="font-bold">管理員：</span>
              <span>admin@lms.com / password</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-bold">學生：</span>
              <span>student@example.com / password</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
