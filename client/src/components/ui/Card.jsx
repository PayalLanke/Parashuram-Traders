import { cn } from '../../utils/cn';

export const Card = ({ children, className, glass = false }) => {
  return (
    <div
      className={cn(
        "rounded-xl p-6 transition-all duration-300",
        glass ? "glass" : "bg-white dark:bg-slate-800 shadow-lg border border-gray-100 dark:border-slate-700",
        className
      )}
    >
      {children}
    </div>
  );
};
