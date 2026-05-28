import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setCredentials, setStep } from '../redux/slices/registrationSlice';
import Button from './Button';
import Input from './Input';
import DatePicker from './DatePicker';

const Step5Credentials = () => {
  const dispatch = useDispatch();
  const reg = useSelector((state) => state.registration);

  const [password, setPassword] = useState(reg.password || '');
  const [confirmPassword, setConfirmPassword] = useState(reg.password || '');
  const [birthday, setBirthday] = useState(reg.birthday || '');
  const [phoneNumber, setPhoneNumber] = useState(reg.phoneNumber || '');
  const [acceptedTerms, setAcceptedTerms] = useState(reg.acceptedTerms || false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};

    if (password.length < 8) errs.password = 'Password must be at least 8 characters.';
    else if (!/[A-Z]/.test(password)) errs.password = 'Password must contain at least 1 uppercase letter.';
    else if (!/\d/.test(password)) errs.password = 'Password must contain at least 1 number.';

    if (password !== confirmPassword) errs.confirmPassword = 'Passwords do not match. Please re-enter.';

    if (!birthday) errs.birthday = 'Please select your date of birth.';

    if (!phoneNumber.trim()) errs.phoneNumber = 'Please enter your contact number.';

    if (!acceptedTerms) errs.terms = 'You must accept the Terms of Service.';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const isFormFilled =
    password.trim() !== '' &&
    confirmPassword.trim() !== '' &&
    birthday !== '' &&
    phoneNumber.trim() !== '' &&
    acceptedTerms;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    dispatch(setCredentials({ password, birthday, phoneNumber, acceptedTerms }));
    dispatch(setStep(6));
  };

  const handleBack = () => {
    dispatch(setStep(4));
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
        Login Credentials
      </h1>

      <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5" style={{ maxWidth: 568 }}>
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          error={errors.password}
        />

        <Input
          label="Confirm password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Enter password"
          error={errors.confirmPassword}
        />

        <DatePicker
          label="Birthday"
          value={birthday}
          onChange={setBirthday}
          error={errors.birthday}
        />

        <Input
          label="Contact number"
          type="tel"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          placeholder="Enter contact number"
          error={errors.phoneNumber}
        />

        <label className="flex items-start gap-3 cursor-pointer select-none">
          <span
            onClick={() => setAcceptedTerms(!acceptedTerms)}
            className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border flex items-center justify-center transition"
            style={{
              borderColor: errors.terms ? '#DA6C74' : acceptedTerms ? '#DA6C74' : '#BDBDBD',
              backgroundColor: acceptedTerms ? '#DA6C74' : 'white',
            }}
          >
            {acceptedTerms && (
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 4l3 3 5-6" />
              </svg>
            )}
          </span>
          <span className="font-lato text-[14px] leading-[18px] text-gray-700">
            I agree to Woliba's{' '}
            <a href="/terms" target="_blank" className="text-primary hover:text-primary/80">Terms of Service</a>
            {' '}and{' '}
            <a href="/terms" target="_blank" className="text-primary hover:text-primary/80">Privacy Policy</a>.
          </span>
        </label>
        {errors.terms && (
          <p className="font-lato text-[13px] leading-[16px] text-primary -mt-3">{errors.terms}</p>
        )}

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

          <Button type="submit" disabled={!isFormFilled}>
            Next
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Step5Credentials;
