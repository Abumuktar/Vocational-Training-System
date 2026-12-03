const colorMap = {
  electric: 'bg-electric-500',
  accent: 'bg-accent-500',
  success: 'bg-success-500',
  navy: 'bg-navy-700',
};

export default function ProgressBar({
  value = 0,
  max = 100,
  label,
  showPercent = true,
  color = 'electric',
  size = 'md',
  className = '',
}) {
  const percent = Math.min(Math.round((value / max) * 100), 100);
  const heights = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };

  return (
    <div className={`w-full ${className}`}>
      {(label || showPercent) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && <span className="text-sm font-medium text-navy-700">{label}</span>}
          {showPercent && <span className="text-sm font-semibold text-navy-500">{percent}%</span>}
        </div>
      )}
      <div className={`w-full bg-navy-100 rounded-full overflow-hidden ${heights[size]}`}>
        <div
          className={`${heights[size]} ${colorMap[color]} rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${percent}%` }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
        />
      </div>
    </div>
  );
}
