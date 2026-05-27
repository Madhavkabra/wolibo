import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  setUserDetails,
  setToken,
  setStep,
  setLoading,
  setError,
} from '../redux/slices/registrationSlice';
// import { saveUserAndSendOtp } from '../services/registrationService';
import Button from './Button';
import Input from './Input';

const Step2UserDetails = () => {
  const dispatch = useDispatch();
  const reg = useSelector((state) => state.registration);

  const [email, setEmail] = useState(reg.email || '');
  const [firstName, setFirstName] = useState(reg.firstName || '');
  const [lastName, setLastName] = useState(reg.lastName || '');
  const companyName = reg.companyName;
  const loading = reg.loading;
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const nameRegex = /^[a-zA-Z\s]+$/;

    if (!emailRegex.test(email)) errs.email = 'Please enter a valid email address.';
    if (!nameRegex.test(firstName)) errs.firstName = 'First name must contain only letters.';
    if (!nameRegex.test(lastName)) errs.lastName = 'Last name must contain only letters.';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const isFormFilled =
    email.trim() !== '' && firstName.trim() !== '' && lastName.trim() !== '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormFilled || !validate()) return;

    dispatch(setError(null));
    dispatch(setLoading(true));

    try {
      // TODO: Uncomment when CORS is resolved
      // const res = await saveUserAndSendOtp(companyId, email, firstName, lastName);
      // const data = res.data;
      // if (data.status === 'success') {
      //   dispatch(setUserDetails({ email, firstName, lastName }));
      //   dispatch(setToken(data.data.token));
      //   dispatch(setStep(3));
      // } else {
      //   setErrors({ form: data.error || 'Something went wrong.' });
      // }

      // Mock response
      dispatch(setUserDetails({ email, firstName, lastName }));
      dispatch(setToken('mock-token-for-testing'));
      dispatch(setStep(3));
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to send OTP. Please try again.';
      setErrors({ form: msg });
    } finally {
      dispatch(setLoading(false));
    }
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
        Registration
      </h1>

      {errors.form && (
        <p className="text-primary text-sm text-center">{errors.form}</p>
      )}

      <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5" style={{ maxWidth: 568 }}>
        <Input
          label="Email ID"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email id"
          error={errors.email}
        />

        <Input
          label="First name"
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="Enter First name"
          error={errors.firstName}
        />

        <Input
          label="Last name"
          type="text"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          placeholder="Enter Last name"
          error={errors.lastName}
        />

        <Input
          label="Company name"
          type="text"
          value={companyName}
          disabled
        />

        <hr className="w-full border-t border-gray-200" />

        <div className="flex justify-center">
          <Button type="submit" disabled={!isFormFilled || loading}>
            {loading ? 'Sending OTP...' : 'Verify email'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Step2UserDetails;
