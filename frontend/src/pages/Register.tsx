import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import { RegisterFormData } from '../types';

const Register: React.FC = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>();

  const password = watch('password');

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    try {
      await registerUser(data);
      toast.success('註冊成功！歡迎來到我們的平台。');
      navigate('/dashboard');
    } catch (error: any) {
      const message = error.response?.data?.message || '註冊失敗，請重試。';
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
                d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
              />
            </svg>
          </div>
          <h2 className="title-hand-drawn text-3xl mb-4">
            建立你的帳戶
          </h2>
          <p className="text-amber-700 text-lg">
            或者{' '}
            <Link
              to="/login"
              className="font-bold text-amber-600 hover:text-amber-700 underline"
            >
              登入現有帳戶
            </Link>
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            <div>
              <label htmlFor="username" className="form-label">
                用戶名
              </label>
              <input
                id="username"
                type="text"
                autoComplete="username"
                {...register('username', {
                  required: '用戶名是必填項',
                  minLength: {
                    value: 3,
                    message: '用戶名至少需要3個字符',
                  },
                  maxLength: {
                    value: 50,
                    message: '用戶名不能超過50個字符',
                  },
                  pattern: {
                    value: /^[a-zA-Z0-9_]+$/,
                    message: '用戶名只能包含字母、數字和下劃線',
                  },
                })}
                className={`input ${errors.username ? 'border-red-500' : ''}`}
                placeholder="輸入你的用戶名"
              />
              {errors.username && (
                <p className="form-error">{errors.username.message}</p>
              )}
            </div>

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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="first_name" className="form-label">
                  名字
                </label>
                <input
                  id="first_name"
                  type="text"
                  autoComplete="given-name"
                  {...register('first_name', {
                    maxLength: {
                      value: 50,
                      message: '名字不能超過50個字符',
                    },
                  })}
                  className="input"
                  placeholder="輸入你的名字"
                />
              </div>

              <div>
                <label htmlFor="last_name" className="form-label">
                  姓氏
                </label>
                <input
                  id="last_name"
                  type="text"
                  autoComplete="family-name"
                  {...register('last_name', {
                    maxLength: {
                      value: 50,
                      message: '姓氏不能超過50個字符',
                    },
                  })}
                  className="input"
                  placeholder="輸入你的姓氏"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="form-label">
                密碼
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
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

            <div>
              <label htmlFor="confirm_password" className="form-label">
                確認密碼
              </label>
              <div className="relative">
                <input
                  id="confirm_password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  {...register('confirm_password', {
                    required: '請確認你的密碼',
                    validate: (value) =>
                      value === password || '密碼不匹配',
                  })}
                  className={`input pr-12 ${errors.confirm_password ? 'border-red-500' : ''}`}
                  placeholder="確認你的密碼"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-4 flex items-center"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeSlashIcon className="h-5 w-5 text-amber-600" />
                  ) : (
                    <EyeIcon className="h-5 w-5 text-amber-600" />
                  )}
                </button>
              </div>
              {errors.confirm_password && (
                <p className="form-error">{errors.confirm_password.message}</p>
              )}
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
                '建立帳戶'
              )}
            </button>
          </div>

          <div className="text-center">
            <p className="text-amber-700 text-lg">
              已經有帳戶了？{' '}
              <Link
                to="/login"
                className="font-bold text-amber-600 hover:text-amber-700 underline"
              >
                在這裡登入
              </Link>
            </p>
          </div>
        </form>

        {/* 條款和條件 */}
        <div className="text-center">
          <p className="text-xs text-amber-600">
            建立帳戶即表示你同意我們的{' '}
            <Link to="/terms" className="text-amber-700 hover:text-amber-800 underline">
              服務條款
            </Link>{' '}
            和{' '}
            <Link to="/privacy" className="text-amber-700 hover:text-amber-800 underline">
              隱私政策
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
