const Button = ({ children, disabled = false, onClick, type = 'button', className = '' }) => {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`min-w-[200px] h-12 rounded-[4px] px-5 text-[14px] font-medium flex items-center justify-center gap-2 transition ${
        disabled
          ? 'bg-[#EFEFEF] text-gray-400 cursor-not-allowed'
          : 'bg-primary text-white hover:bg-primary/90 cursor-pointer'
      } ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
