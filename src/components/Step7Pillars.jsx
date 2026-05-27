import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setWellbeingPillars, setStep } from '../redux/slices/registrationSlice';
import wellbeingPillars from '../utils/wellbeingPillars';
import Button from './Button';

const MAX_PILLARS = 3;

const Step7Pillars = () => {
  const dispatch = useDispatch();
  const reg = useSelector((state) => state.registration);

  const [selected, setSelected] = useState(reg.wellbeingPillars || []);

  const togglePillar = (id) => {
    setSelected((prev) => {
      if (prev.includes(id)) {
        return prev.filter((x) => x !== id);
      }
      if (prev.length >= MAX_PILLARS) return prev;
      return [...prev, id];
    });
  };

  const getOrder = (id) => {
    const idx = selected.indexOf(id);
    return idx === -1 ? null : idx + 1;
  };

  const handleSubmit = () => {
    if (selected.length !== MAX_PILLARS) return;
    dispatch(setWellbeingPillars(selected));
    dispatch(setStep(8));
  };

  const handleBack = () => {
    dispatch(setWellbeingPillars(selected));
    dispatch(setStep(6));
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
        Select any 3 well-being pillars goal you want to achieve
      </h1>

      <div className="w-full grid grid-cols-3 gap-4">
        {wellbeingPillars.map((pillar) => {
          const order = getOrder(pillar.id);
          const isActive = order !== null;

          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => togglePillar(pillar.id)}
              className={`flex items-start gap-3 p-4 rounded border text-left transition ${
                isActive
                  ? 'border-primary/30 bg-primary/5'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div
                className="flex-shrink-0 w-5 h-5 rounded flex items-center justify-center mt-0.5"
                style={{
                  border: isActive ? 'none' : '1.5px solid #BDBDBD',
                  backgroundColor: isActive ? '#DA6C74' : 'white',
                  borderRadius: 4,
                }}
              >
                {isActive && (
                  <span className="text-white text-[11px] font-bold leading-none">
                    {order}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-lato font-medium text-[14px] leading-[18px] text-gray-900">
                  {pillar.title}
                </span>
                <span className="font-lato text-[12px] leading-[16px] text-gray-400">
                  {pillar.description}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <hr className="w-full border-t border-gray-200" />

      <div className="flex gap-4 w-full justify-center">
        <button
          type="button"
          onClick={handleBack}
          className="min-w-[200px] h-12 rounded-[4px] px-5 text-[14px] font-medium flex items-center justify-center gap-2 hover:bg-primary/5 transition"
          style={{ border: '1px solid #DA6C74', color: '#DA6C74' }}
        >
          <svg width="8" height="12" viewBox="0 0 8 12" fill="none" stroke="#DA6C74" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 1L2 6l5 5" />
          </svg>
          Back
        </button>

        <Button onClick={handleSubmit} disabled={selected.length !== MAX_PILLARS}>
          Done
        </Button>
      </div>
    </div>
  );
};

export default Step7Pillars;
