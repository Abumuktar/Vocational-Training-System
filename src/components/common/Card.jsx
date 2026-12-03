const paddingMap = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export default function Card({
  children,
  header,
  headerAction,
  padding = 'md',
  elevated = false,
  hover = false,
  className = '',
  onClick,
  ...props
}) {
  const base = elevated ? 'card-elevated' : 'card';
  const hoverClass = hover ? 'cursor-pointer hover:shadow-lg hover:border-electric-200 transition-all duration-200' : '';

  return (
    <div
      className={`${base} ${hoverClass} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      {...props}
    >
      {header && (
        <div className="flex items-center justify-between px-6 py-4 border-b border-navy-100">
          <h3 className="font-semibold text-navy-900">{header}</h3>
          {headerAction}
        </div>
      )}
      <div className={paddingMap[padding]}>{children}</div>
    </div>
  );
}
