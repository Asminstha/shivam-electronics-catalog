import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '../../utils/validators';
import { useAuthStore } from '../../store/authStore';
import { Lock } from 'lucide-react';

export default function AdminLogin({ onLoginSuccess }) {
  const { login } = useAuthStore();
  const [error, setError] = useState('');
  const [isAttempting, setIsAttempting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    setError('');
    setIsAttempting(true);
    
    // Add delay for security
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    const result = login(data.password, 'Admin');
    
    if (result.success) {
      setIsAttempting(false);
      onLoginSuccess();
    } else {
      setError(result.message);
      setIsAttempting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-900 dark:to-gray-950 px-4">
      <div className="card max-w-md w-full shadow-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full mb-4 shadow-lg">
            <Lock size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-50">
            Admin Login
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Secure access to admin panel
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg animate-shake">
              <p className="text-red-700 dark:text-red-400 text-sm font-semibold">
                ⚠️ {error}
              </p>
            </div>
          )}

          {/* Password Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 dark:text-gray-50 mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter admin password"
              {...register('password')}
              className="input-field"
              disabled={isSubmitting || isAttempting}
              autoComplete="current-password"
            />
            {errors.password && (
              <p className="text-red-500 dark:text-red-400 text-sm mt-2">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || isAttempting}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:from-blue-400 disabled:to-cyan-400 text-white rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
          >
            {isSubmitting || isAttempting ? 'Authenticating...' : 'Login'}
          </button>
        </form>

        {/* Security Note */}
        <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <p className="text-sm text-blue-900 dark:text-blue-300 text-center">
            <span className="font-semibold">🔒 Secure Admin Area</span>
            <br />
            Only authorized personnel can access
          </p>
        </div>
      </div>
    </div>
  );
}