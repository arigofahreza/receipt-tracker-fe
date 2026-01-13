import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
}

const Button: React.FC<ButtonProps> = ({ children, loading, disabled, ...props }) => (
  <button
    className={`relative overflow-hidden py-3 px-6 rounded-xl font-bold transition-all duration-500 ease-in-out transform active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 flex items-center justify-center gap-2 ${loading ? 'w-14 h-14 rounded-full mx-auto px-0' : 'w-full'} ${props.className || 'bg-gray-50 text-gray-700 border border-gray-200 hover:bg-gray-100 shadow-sm'}`}
    disabled={disabled || loading}
    {...props}
  >
    <span className={`flex items-center gap-2 transition-all duration-300 ${loading ? 'opacity-0 scale-0' : 'opacity-100 scale-100'}`}>
      {children}
    </span>
    {loading && (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="button-loader-gray"></div>
      </div>
    )}
  </button>
);

export default Button;
