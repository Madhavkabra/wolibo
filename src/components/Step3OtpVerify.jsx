import { useState, useRef, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  setStep,
  setLoading,
  setError,
  setOtpDigits,
  setOtpTimerStart,
  setToken,
} from '../redux/slices/registrationSlice';
// import { verifyOtp, resendOtp } from '../services/registrationService';
import Button from './Button';

const OTP_LENGTH = 6;
const RESEND_SECONDS = 180;

const Step3OtpVerify = () => {
  const dispatch = useDispatch();
  const { token, email, loading, otpDigits, otpTimerStart } = useSelector(
    (state) => state.registration
  );

  const [digits, setDigits] = useState(otpDigits || Array(OTP_LENGTH).fill(''));
  const [formError, setFormError] = useState('');
  const inputsRef = useRef([]);

  const getRemaining = useCallback(() => {
    if (!otpTimerStart) return RESEND_SECONDS;
    const elapsed = Math.floor((Date.now() - otpTimerStart) / 1000);
    return Math.max(0, RESEND_SECONDS - elapsed);
  }, [otpTimerStart]);

  const [timer, setTimer] = useState(getRemaining);
  const canResend = timer <= 0;

  useEffect(() => {
    if (!otpTimerStart) {
      dispatch(setOtpTimerStart(Date.now()));
    }
  }, [otpTimerStart, dispatch]);

  useEffect(() => {
    if (canResend) return;
    const id = setInterval(() => {
      setTimer(getRemaining());
    }, 1000);
    return () => clearInterval(id);
  }, [canResend, getRemaining]);

  const formatTime = (secs) => {
    const m = String(Math.floor(secs / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    return `${m} : ${s}`;
  };

  const updateDigits = (newDigits) => {
    setDigits(newDigits);
    dispatch(setOtpDigits(newDigits));
  };

  const handleChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;

    const newDigits = [...digits];
    newDigits[index] = value;
    updateDigits(newDigits);
    setFormError('');

    if (value && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    if (!pasted) return;

    const newDigits = [...digits];
    for (let i = 0; i < pasted.length; i++) {
      newDigits[i] = pasted[i];
    }
    updateDigits(newDigits);

    const focusIndex = Math.min(pasted.length, OTP_LENGTH - 1);
    inputsRef.current[focusIndex]?.focus();
  };

  const otpValue = digits.join('');
  const isOtpFilled = otpValue.length === OTP_LENGTH;

  const handleSubmit = async () => {
    if (!isOtpFilled) return;

    setFormError('');
    dispatch(setError(null));
    dispatch(setLoading(true));

    try {
      // TODO: Uncomment when CORS is resolved
      // const res = await verifyOtp(otpValue, token);
      // const data = res.data;
      // if (data.status === true) {
      //   dispatch(setStep(4));
      // } else {
      //   setFormError(data.error || 'Invalid OTP. Please try again.');
      // }

      // Mock response
      dispatch(setStep(4));
    } catch (err) {
      const msg = err.response?.data?.error || 'OTP verification failed. Please try again.';
      setFormError(msg);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleResend = async () => {
    if (!canResend) return;

    setFormError('');
    dispatch(setLoading(true));

    try {
      // TODO: Uncomment when CORS is resolved
      // const res = await resendOtp(email);
      // if (res.data?.data?.token) {
      //   dispatch(setToken(res.data.data.token));
      // }

      // Mock resend
      dispatch(setOtpTimerStart(Date.now()));
      setTimer(RESEND_SECONDS);
      updateDigits(Array(OTP_LENGTH).fill(''));
      inputsRef.current[0]?.focus();
    } catch {
      setFormError('Failed to resend OTP. Please try again.');
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleBack = () => {
    dispatch(setStep(2));
  };

  return (
    <div
      className="w-full bg-white flex flex-col items-center gap-5"
      style={{
        maxWidth: 600,
        borderRadius: 16,
        border: '1px solid #E5E7EB',
        padding: '20px 16px',
      }}
    >
      <h1 className="font-lato font-bold text-[32px] leading-[38px] text-center text-gray-900">
        Input verification code
      </h1>

      <p className="font-lato text-[14px] text-gray-500 text-center">
        We've sent a 6-digit OTP to your work email Please enter it below to continue.
      </p>

      {formError && (
        <p className="text-primary text-sm text-center">{formError}</p>
      )}

      <div className="flex gap-3 justify-center" onPaste={handlePaste}>
        {digits.map((digit, i) => (
          <input
            key={i}
            ref={(el) => (inputsRef.current[i] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            className="font-lato text-[18px] text-center text-gray-900 outline-none transition-colors"
            style={{
              width: 44,
              height: 48,
              borderRadius: 4,
              border: `1.25px solid ${formError ? '#DA6C74' : '#BDBDBD'}`,
            }}
            onFocus={(e) => { e.target.style.borderColor = formError ? '#DA6C74' : '#2C3E50'; }}
            onBlur={(e) => { e.target.style.borderColor = formError ? '#DA6C74' : '#BDBDBD'; }}
          />
        ))}
      </div>

      <div className="text-center">
        {canResend ? (
          <button
            type="button"
            onClick={handleResend}
            disabled={loading}
            className="font-lato text-[14px] font-medium text-white rounded-[4px] px-6 py-2 transition"
            style={{ backgroundColor: '#DA6C74' }}
          >
            Resend OTP
          </button>
        ) : (
          <p className="font-lato text-[14px] text-gray-700">
            Resend OTP in <span className="font-bold">{formatTime(timer)}</span>
          </p>
        )}
      </div>

      <hr className="w-full border-t border-gray-200" />

      <div className="flex gap-4 w-full justify-center" style={{ maxWidth: 568 }}>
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

        <Button onClick={handleSubmit} disabled={!isOtpFilled || loading}>
          {loading ? 'Verifying...' : 'Submit'}
        </Button>
      </div>
    </div>
  );
};

export default Step3OtpVerify;
