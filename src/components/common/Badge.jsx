import { Lock } from 'lucide-react';

const variants = {
  default: 'bg-navy-100 text-navy-700',
  success: 'bg-success-50 text-success-600',
  warning: 'bg-accent-50 text-accent-700',
  info: 'bg-electric-50 text-electric-600',
  locked: 'bg-navy-100 text-navy-400',
  premium: 'bg-gradient-to-r from-accent-400 to-accent-500 text-white',
};

const sizes = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-xs',
  lg: 'px-3 py-1 text-sm',
};

export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  icon: Icon,
  className = '',
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 font-medium rounded-full
        ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {variant === 'locked' ? (
        <Lock className="w-3 h-3" />
      ) : Icon ? (
        <Icon className="w-3 h-3" />
      ) : null}
      {children}
    </span>
  );
}
