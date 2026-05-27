import { useState } from 'react';

const EyeOpen = () => (
  <svg width="20" height="15" viewBox="0 0 20 15" fill="none">
    <path d="M1 7.5C1 7.5 4.5 1.5 10 1.5C15.5 1.5 19 7.5 19 7.5C19 7.5 15.5 13.5 10 13.5C4.5 13.5 1 7.5 1 7.5Z" stroke="#DA6C74" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="10" cy="7.5" r="3" stroke="#DA6C74" strokeWidth="1.3" />
  </svg>
);

const EyeClosed = () => (
  <svg width="20" height="15" viewBox="0 0 20 15" fill="none">
    <path d="M1 7.5C1 7.5 4.5 1.5 10 1.5C15.5 1.5 19 7.5 19 7.5C19 7.5 15.5 13.5 10 13.5C4.5 13.5 1 7.5 1 7.5Z" stroke="#DA6C74" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="10" cy="7.5" r="3" stroke="#DA6C74" strokeWidth="1.3" />
    <line x1="2" y1="1" x2="18" y2="14" stroke="#DA6C74" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

const Input = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  name,
  disabled = false,
  className = '',
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';

  const borderColor = error ? '#DA6C74' : '#BDBDBD';
  const focusBorder = error ? '#DA6C74' : '#2C3E50';

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {label && (
        <label className="font-lato font-normal text-[14px] leading-[18px]" style={{ color: '#184A61' }}>
          {label}
        </label>
      )}
      <div className="relative">
        <input
          type={isPassword && showPassword ? 'text' : isPassword ? 'password' : type === 'email' ? 'text' : type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className="w-full font-lato text-[14px] leading-[18px] text-gray-900 placeholder-gray-400 outline-none transition-colors"
          style={{
            height: 48,
            borderRadius: 4,
            border: `1.25px solid ${borderColor}`,
            padding: isPassword ? '14px 48px 14px 16px' : '14px 16px',
            backgroundColor: disabled ? '#F9FAFB' : 'white',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = focusBorder;
          }}
          onBlur={(e) => {
            e.target.style.borderColor = borderColor;
          }}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2"
          >
            {showPassword ? <EyeOpen /> : <EyeClosed />}
          </button>
        )}
      </div>
      {error && (
        <p className="font-lato text-[13px] leading-[16px] text-primary">{error}</p>
      )}
    </div>
  );
};

export default Input;
