import { useSelector } from 'react-redux';
import Step1CompanyVerify from '../components/Step1CompanyVerify';
import Step2UserDetails from '../components/Step2UserDetails';
import Step3OtpVerify from '../components/Step3OtpVerify';
import Step4UserProfile from '../components/Step4UserProfile';
import Step5Credentials from '../components/Step5Credentials';
import Step6Interests from '../components/Step6Interests';
import Step7Pillars from '../components/Step7Pillars';
import Step8Welcome from '../components/Step8Welcome';

const Registration = () => {
  const { currentStep } = useSelector((state) => state.registration);

  return (
    <>
      {currentStep === 1 && <Step1CompanyVerify />}
      {currentStep === 2 && <Step2UserDetails />}
      {currentStep === 3 && <Step3OtpVerify />}
      {currentStep === 4 && <Step4UserProfile />}
      {currentStep === 5 && <Step5Credentials />}
      {currentStep === 6 && <Step6Interests />}
      {currentStep === 7 && <Step7Pillars />}
      {currentStep === 8 && <Step8Welcome />}
    </>
  );
};

export default Registration;
