import { useState } from 'react';
import { cn } from '../../utils/cn';
import { Eye, EyeOff } from 'lucide-react';

export const Input = ({ className, error, type, ...props }) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';

  return (
    <div className="w-full flex flex-col gap-1 relative">
      <input
        type={isPassword ? (showPassword ? 'text' : 'password') : type}
        className={cn(
          "w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all duration-300",
          isPassword && "pr-12",
          error && "border-red-500 focus:ring-red-500",
          className
        )}
        {...props}
      />
      {isPassword && (
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 top-[14px] text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      )}
      {error && <span className="text-xs text-red-500 ml-1">{error}</span>}
    </div>
  );
};
