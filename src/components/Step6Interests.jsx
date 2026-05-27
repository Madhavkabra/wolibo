import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setAreasOfInterest, setStep } from '../redux/slices/registrationSlice';
import wellnessInterests from '../utils/wellnessInterests';
import Button from './Button';

const Step6Interests = () => {
  const dispatch = useDispatch();
  const reg = useSelector((state) => state.registration);

  const [selected, setSelected] = useState(reg.areasOfInterest || []);
  const [openCategory, setOpenCategory] = useState(null);

  const toggleInterest = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleCategory = (category) => {
    setOpenCategory(openCategory === category ? null : category);
  };

  const handleSubmit = () => {
    if (selected.length === 0) return;
    dispatch(setAreasOfInterest(selected));
    dispatch(setStep(7));
  };

  const handleBack = () => {
    dispatch(setAreasOfInterest(selected));
    dispatch(setStep(5));
  };

  return (
    <div
      className="w-full bg-white flex flex-col items-center"
      style={{
        width: 1350,
        maxWidth: '100%',
        borderRadius: 16,
        border: '1px solid #E5E7EB',
        padding: '20px 16px',
        gap: 20,
      }}
    >
      <h1 className="font-lato font-bold text-[20px] leading-[28px] text-center text-gray-900">
        Select all wellness interests that apply — at least one is required.
      </h1>

      <div className="w-full flex flex-col">
        {wellnessInterests.map((group) => {
          const isOpen = openCategory === group.category;

          return (
            <div key={group.category}>
              <button
                type="button"
                onClick={() => toggleCategory(group.category)}
                className="w-full flex items-center justify-between px-2"
                style={{
                  height: 48,
                  borderRadius: 4,
                  gap: 4,
                }}
              >
                <span className="font-lato text-[14px] text-gray-600">
                  {group.category}
                </span>
                <svg
                  className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  width="14"
                  height="10"
                  viewBox="0 0 14 10"
                  fill="#DA6C74"
                >
                  <path d="M7 10L0 0h14L7 10z" />
                </svg>
              </button>

              {isOpen && (
                <div className="flex flex-wrap gap-2 py-3 px-2 overflow-x-auto">
                  {group.items.map((item) => {
                    const isActive = selected.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleInterest(item.id)}
                        className={`flex items-center whitespace-nowrap font-lato text-[13px] transition border ${
                          isActive
                            ? 'bg-primary text-white border-primary'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-primary/50'
                        }`}
                        style={{
                          height: 40,
                          borderRadius: 40,
                          padding: '8px 16px',
                          gap: 8,
                        }}
                      >
                        <img
                          src={item.icon}
                          alt=""
                          className="w-5 h-5 object-contain flex-shrink-0"
                          style={isActive ? { filter: 'brightness(0) invert(1)' } : {}}
                          onError={(e) => { e.target.style.display = 'none'; }}
                        />
                        <span>{item.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <hr className="w-full border-t border-gray-200" />

      <div className="flex gap-4 w-full justify-center">
        <button
          type="button"
          onClick={handleBack}
          className="min-w-[200px] h-12 rounded-[4px] px-5 text-[14px] font-medium flex items-center justify-center gap-2 border border-primary text-primary hover:bg-primary/5 transition"
        >
          <svg width="8" height="12" viewBox="0 0 8 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 1L2 6l5 5" />
          </svg>
          Back
        </button>

        <Button onClick={handleSubmit} disabled={selected.length === 0}>
          Next
        </Button>
      </div>
    </div>
  );
};

export default Step6Interests;
