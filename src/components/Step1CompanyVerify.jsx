import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setCompanyDetails,
  setCompanyVerified,
  setLoading,
  setError,
} from '../redux/slices/registrationSlice';
// import { verifyCompany } from '../services/registrationService';
import Button from './Button';
import Input from './Input';

const Step1CompanyVerify = () => {
  const dispatch = useDispatch();
  const reg = useSelector((state) => state.registration);
  const [companyName, setCompanyName] = useState(reg.companyName || '');
  const [password, setPassword] = useState(reg.companyPassword || '');
  const loading = reg.loading;
  const [formError, setFormError] = useState('');

  const isFormFilled = companyName.trim() !== '' && password.trim() !== '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormFilled) return;

    setFormError('');
    dispatch(setError(null));
    dispatch(setLoading(true));

    try {
      // TODO: Uncomment when CORS is resolved
      // const res = await verifyCompany(companyName, password);
      // const data = res.data;
      // if (data.status === 'success' && data.data?.length > 0) {
      //   const company = data.data[0];
      //   dispatch(setCompanyDetails({ companyName: company.company_name, companyPassword: password }));
      //   dispatch(setCompanyVerified({ companyId: company.id }));
      // } else {
      //   setFormError('Invalid company name or password.');
      // }

      // Mock response
      dispatch(setCompanyDetails({ companyName, companyPassword: password }));
      dispatch(setCompanyVerified({ companyId: 12 }));
    } catch (err) {
      const msg = err.response?.data?.error || 'Invalid company name or password.';
      setFormError(msg);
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

      {formError && (
        <p className="text-primary text-sm text-center">{formError}</p>
      )}

      <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5" style={{ maxWidth: 568 }}>
        <Input
          label="Company Name"
          type="text"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          placeholder="Enter Company Name"
        />

        <Input
          label="Company Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter Company Password"
        />

        <hr className="w-full border-t border-gray-200" />

        <div className="flex justify-center">
          <Button type="submit" disabled={!isFormFilled || loading}>
            {loading ? 'Verifying...' : 'Next'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Step1CompanyVerify;
