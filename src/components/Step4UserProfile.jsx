import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  setUserDetails,
  setStep,
  setLoading,
} from '../redux/slices/registrationSlice';
import Button from './Button';
import Input from './Input';

const Step4UserProfile = () => {
  const dispatch = useDispatch();
  const reg = useSelector((state) => state.registration);

  const [firstName, setFirstName] = useState(reg.firstName || '');
  const [lastName, setLastName] = useState(reg.lastName || '');
  const [errors, setErrors] = useState({});

  const isFormFilled = firstName.trim() !== '' && lastName.trim() !== '';

  const validate = () => {
    const errs = {};
    const nameRegex = /^[a-zA-Z\s]+$/;

    if (!nameRegex.test(firstName)) errs.firstName = 'First name must contain only letters.';
    if (!nameRegex.test(lastName)) errs.lastName = 'Last name must contain only letters.';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormFilled || !validate()) return;

    dispatch(setLoading(true));
    dispatch(setUserDetails({ email: reg.email, firstName, lastName }));
    dispatch(setStep(5));
    dispatch(setLoading(false));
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

      <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5" style={{ maxWidth: 568 }}>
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
          label="Work email"
          type="email"
          value={reg.email}
          disabled
        />

        <Input
          label="Company name"
          type="text"
          value={reg.companyName}
          disabled
        />

        <hr className="w-full border-t border-gray-200" />

        <div className="flex justify-center">
          <Button type="submit" disabled={!isFormFilled}>
            Next
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Step4UserProfile;
