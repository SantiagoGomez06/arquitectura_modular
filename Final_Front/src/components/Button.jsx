const variants = {
  primary:
    'bg-accent-500 hover:bg-accent-600 text-surface-900 font-semibold',
  secondary:
    'bg-surface-700 hover:bg-surface-600 text-gray-100 border border-surface-600',
  danger: 'bg-red-600/90 hover:bg-red-600 text-white',
  ghost: 'hover:bg-surface-700 text-gray-300',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-2.5',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
