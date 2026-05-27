import { useState, useRef, useEffect } from 'react';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
const getFirstDayOfMonth = (year, month) => {
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1;
};

const DatePicker = ({ label, value, onChange, placeholder = 'Select date of birth [MM/DD/YYYY]', error }) => {
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(2007);
  const [viewMonth, setViewMonth] = useState(0);
  const [showMonthSelect, setShowMonthSelect] = useState(false);
  const [showYearSelect, setShowYearSelect] = useState(false);
  const overlayRef = useRef(null);
  const monthListRef = useRef(null);
  const yearListRef = useRef(null);

  const selectedDate = value ? new Date(value) : null;

  useEffect(() => {
    if (open && selectedDate) {
      setViewYear(selectedDate.getFullYear());
      setViewMonth(selectedDate.getMonth());
    }
    if (open) {
      setShowMonthSelect(false);
      setShowYearSelect(false);
    }
  }, [open]);

  useEffect(() => {
    if (showMonthSelect && monthListRef.current) {
      const active = monthListRef.current.querySelector('[data-active="true"]');
      if (active) active.scrollIntoView({ block: 'center' });
    }
  }, [showMonthSelect]);

  useEffect(() => {
    if (showYearSelect && yearListRef.current) {
      const active = yearListRef.current.querySelector('[data-active="true"]');
      if (active) active.scrollIntoView({ block: 'center' });
    }
  }, [showYearSelect]);

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);

  const prevMonthDays = getDaysInMonth(viewYear, viewMonth - 1);
  const leadingDays = [];
  for (let i = firstDay - 1; i >= 0; i--) leadingDays.push(prevMonthDays - i);

  const currentDays = [];
  for (let i = 1; i <= daysInMonth; i++) currentDays.push(i);

  const totalCells = leadingDays.length + currentDays.length;
  const trailingCount = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
  const trailingDays = [];
  for (let i = 1; i <= trailingCount; i++) trailingDays.push(i);

  const isSelected = (day) => {
    if (!selectedDate) return false;
    return selectedDate.getDate() === day && selectedDate.getMonth() === viewMonth && selectedDate.getFullYear() === viewYear;
  };

  const isToday = (day) => {
    const today = new Date();
    return today.getDate() === day && today.getMonth() === viewMonth && today.getFullYear() === viewYear;
  };

  const handleDayClick = (day) => {
    const m = String(viewMonth + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    onChange(`${viewYear}-${m}-${d}`);
  };

  const formatDisplay = (val) => {
    if (!val) return '';
    const d = new Date(val);
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${m}/${day}/${d.getFullYear()}`;
  };

  const currentYear = new Date().getFullYear();
  const years = [];
  for (let y = currentYear; y >= 1920; y--) years.push(y);

  const borderColor = error ? '#DA6C74' : '#BDBDBD';

  const toggleMonth = () => {
    setShowMonthSelect(!showMonthSelect);
    setShowYearSelect(false);
  };

  const toggleYear = () => {
    setShowYearSelect(!showYearSelect);
    setShowMonthSelect(false);
  };

  return (
    <div className="flex flex-col gap-3">
      {label && (
        <label className="font-lato font-normal text-[14px] leading-[18px]" style={{ color: '#184A61' }}>
          {label}
        </label>
      )}
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="w-full text-left font-lato text-[14px] leading-[18px] outline-none transition-colors flex items-center justify-between"
          style={{
            height: 48,
            borderRadius: 4,
            border: `1.25px solid ${borderColor}`,
            padding: '14px 16px',
            color: value ? '#111827' : '#9CA3AF',
            backgroundColor: 'white',
          }}
        >
          <span>{value ? formatDisplay(value) : placeholder}</span>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <rect x="1.5" y="3.5" width="19" height="17" rx="3" stroke="#DA6C74" strokeWidth="1.4" />
            <line x1="1.5" y1="8.5" x2="20.5" y2="8.5" stroke="#DA6C74" strokeWidth="1.4" />
            <line x1="6.5" y1="1" x2="6.5" y2="5.5" stroke="#DA6C74" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="15.5" y1="1" x2="15.5" y2="5.5" stroke="#DA6C74" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="6" cy="12" r="1" fill="#DA6C74" />
            <circle cx="11" cy="12" r="1" fill="#DA6C74" />
            <circle cx="16" cy="12" r="1" fill="#DA6C74" />
            <circle cx="6" cy="16" r="1" fill="#DA6C74" />
            <circle cx="11" cy="16" r="1" fill="#DA6C74" />
            <circle cx="16" cy="16" r="1" fill="#DA6C74" />
          </svg>
        </button>
      </div>
      {error && (
        <p className="font-lato text-[13px] leading-[16px] text-primary">{error}</p>
      )}

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30"
          ref={overlayRef}
          onClick={(e) => { if (e.target === overlayRef.current) setOpen(false); }}
        >
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-[420px]">
            <h2 className="font-lato font-bold text-[18px] text-gray-900 text-center mb-5">
              Select date
            </h2>

            <div className="flex items-center gap-6 mb-4">
              <button
                type="button"
                onClick={toggleMonth}
                className="font-lato text-[14px] text-gray-700 flex items-center gap-1.5 hover:text-gray-900 transition"
              >
                {MONTHS[viewMonth]}
                <svg className={`transition-transform ${showMonthSelect ? 'rotate-180' : ''}`} width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 1l4 4 4-4" />
                </svg>
              </button>
              <button
                type="button"
                onClick={toggleYear}
                className="font-lato text-[14px] text-gray-700 flex items-center gap-1.5 hover:text-gray-900 transition"
              >
                {viewYear}
                <svg className={`transition-transform ${showYearSelect ? 'rotate-180' : ''}`} width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 1l4 4 4-4" />
                </svg>
              </button>
            </div>

            <div className="relative">
              {showMonthSelect && (
                <div
                  ref={monthListRef}
                  className="absolute left-0 top-0 z-10 bg-white border-r border-gray-200 overflow-y-auto"
                  style={{ width: 130, maxHeight: 240 }}
                >
                  {MONTHS.map((m, i) => (
                    <button
                      key={m}
                      type="button"
                      data-active={viewMonth === i}
                      onClick={() => { setViewMonth(i); setShowMonthSelect(false); }}
                      className={`w-full text-left px-4 py-3 text-[14px] font-lato transition ${
                        viewMonth === i
                          ? 'bg-primary text-white font-medium'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              )}

              {showYearSelect && (
                <div
                  ref={yearListRef}
                  className="absolute top-0 z-10 bg-white border-r border-gray-200 overflow-y-auto"
                  style={{ left: 120, width: 100, maxHeight: 240 }}
                >
                  {years.map((y) => (
                    <button
                      key={y}
                      type="button"
                      data-active={viewYear === y}
                      onClick={() => { setViewYear(y); setShowYearSelect(false); }}
                      className={`w-full text-left px-4 py-3 text-[14px] font-lato transition ${
                        viewYear === y
                          ? 'bg-primary text-white font-medium'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {y}
                    </button>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-7 gap-0 mb-1">
                {DAYS.map((d) => (
                  <div key={d} className="text-center text-[12px] text-gray-400 font-medium py-1">
                    {d}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-0">
                {leadingDays.map((d, i) => (
                  <div key={`lead-${i}`} className="text-center text-[13px] text-gray-300 py-2">
                    {d}
                  </div>
                ))}
                {currentDays.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => handleDayClick(d)}
                    className={`text-center text-[13px] py-2 rounded-lg transition ${
                      isSelected(d)
                        ? 'bg-primary text-white'
                        : isToday(d)
                          ? 'bg-primary/10 text-primary font-bold'
                          : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {d}
                  </button>
                ))}
                {trailingDays.map((d, i) => (
                  <div key={`trail-${i}`} className="text-center text-[13px] text-gray-300 py-2">
                    {d}
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-5 w-full h-10 rounded-[4px] bg-primary text-white text-[14px] font-medium hover:bg-primary/90 transition"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DatePicker;
