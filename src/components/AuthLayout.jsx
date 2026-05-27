import { useState, useRef, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { resetRegistration } from '../redux/slices/registrationSlice';
import backgroundImg from '../assets/image.png';
import logoImg from '../assets/Logo.svg';

const languages = [
  { code: 'en', label: 'En', flag: '\u{1F1FA}\u{1F1F8}' },
  { code: 'es', label: 'Es', flag: '\u{1F1EA}\u{1F1F8}' },
  { code: 'fr', label: 'Fr', flag: '\u{1F1EB}\u{1F1F7}' },
  { code: 'de', label: 'De', flag: '\u{1F1E9}\u{1F1EA}' },
];

const AuthLayout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentStep } = useSelector((state) => state.registration);
  const [lang, setLang] = useState('en');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedLang = languages.find((l) => l.code === lang);
  const hideBg = currentStep >= 7;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div
      className="relative min-h-screen flex flex-col"
      style={hideBg ? { backgroundColor: '#F9FAFB' } : {
        backgroundImage: `url(${backgroundImg})`,
        backgroundSize: '100% 100%',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <header className="relative z-10 flex items-center justify-between" style={{ padding: '12px 40px 0 28px' }}>
        <img
          src={logoImg}
          alt="Woliba"
          className="cursor-pointer"
          style={{ width: 209.65, height: 72, padding: 12 }}
          onClick={() => { dispatch(resetRegistration()); navigate('/'); }}
        />

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 text-gray-600 text-sm hover:text-gray-800 transition"
          >
            <span>Language</span>
            <span className="text-lg">{selectedLang.flag}</span>
            <span className="font-medium">{selectedLang.label}</span>
            <svg
              className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
              width="10"
              height="7"
              viewBox="0 0 10 7"
              fill="#DA6C74"
            >
              <path d="M5 7L0 0h10L5 7z" />
            </svg>
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50 min-w-[120px]">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => {
                    setLang(l.code);
                    setDropdownOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2 hover:bg-gray-50 transition ${
                    lang === l.code ? 'text-primary font-medium' : 'text-gray-700'
                  }`}
                >
                  <span>{l.flag}</span>
                  <span>{l.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-8">
        <Outlet />
      </main>

      <footer className="relative z-10 flex items-center justify-center gap-6 py-5 text-sm" style={{ background: 'none' }}>
        <a href="/terms" className="text-primary hover:text-primary/80 transition" style={{ background: 'none' }}>
          Terms of Use
        </a>
        <a href="/contact" className="text-primary hover:text-primary/80 transition" style={{ background: 'none' }}>
          Contact Us
        </a>
      </footer>
    </div>
  );
};

export default AuthLayout;
