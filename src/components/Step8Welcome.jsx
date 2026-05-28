import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setLoading, setError, resetRegistration } from '../redux/slices/registrationSlice';
import loaderVideo from '../assets/Loader scrren GIF.mp4';
import welcomeIllustration from '../assets/lastSVG.svg';

const Step8Welcome = () => {
  const dispatch = useDispatch();
  const reg = useSelector((state) => state.registration);
  const [phase, setPhase] = useState('loading');

  useEffect(() => {
    let cancelled = false;

    const register = async () => {
      dispatch(setLoading(true));
      dispatch(setError(null));

      try {
        // TODO: Uncomment when CORS is resolved
        // const { completeRegistration } = await import('../services/registrationService');
        // const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        // await completeRegistration({
        //   fname: reg.firstName,
        //   lname: reg.lastName,
        //   password: reg.password,
        //   time_zone: timezone,
        //   token: reg.token,
        //   areas_of_interest: reg.areasOfInterest,
        //   wellbeing_pillars: reg.wellbeingPillars,
        //   accepted_privacy_policy: reg.acceptedTerms,
        //   birthday: reg.birthday,
        //   phone_number: reg.phoneNumber,
        //   user_type: 0,
        //   language_id: 1,
        // });

        await new Promise((resolve) => setTimeout(resolve, 3000));

        if (cancelled) return;
        dispatch(setLoading(false));
        setPhase('welcome');
      } catch (err) {
        if (cancelled) return;
        dispatch(setLoading(false));
        dispatch(setError(err?.response?.data?.error || 'Registration failed'));
        setPhase('welcome');
      }
    };

    register();
    return () => { cancelled = true; };
  }, [dispatch]);

  if (phase === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center gap-5">
        <video
          src={loaderVideo}
          autoPlay
          loop
          muted
          playsInline
          className="w-28 h-28 object-contain"
        />
        <p className="font-lato text-[16px] leading-[22px] text-gray-600 text-center">
          Getting your wellness journey<br />ready...
        </p>
      </div>
    );
  }

  if (reg.error) {
    return (
      <div className="flex flex-col items-center justify-center gap-5">
        <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
        </div>
        <h1 className="font-lato font-bold text-[24px] leading-[32px] text-center text-gray-900">
          Registration Failed
        </h1>
        <p className="font-lato text-[14px] text-center text-gray-500">{reg.error}</p>
        <button
          type="button"
          onClick={() => dispatch(resetRegistration())}
          className="min-w-[200px] h-12 rounded-[4px] px-5 text-[14px] font-medium flex items-center justify-center bg-primary text-white hover:bg-primary/90 transition"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center justify-center gap-8 w-full">
      <div
        className="absolute rounded-full"
        style={{ width: 400, height: 400, background: 'radial-gradient(circle, rgba(134,239,172,0.45) 0%, transparent 70%)', filter: 'blur(60px)', top: -80, left: '20%' }}
      />
      <div
        className="absolute rounded-full"
        style={{ width: 450, height: 400, background: 'radial-gradient(circle, rgba(253,224,71,0.4) 0%, transparent 70%)', filter: 'blur(60px)', top: -120, right: '15%' }}
      />
      <div
        className="absolute rounded-full"
        style={{ width: 350, height: 350, background: 'radial-gradient(circle, rgba(96,165,250,0.35) 0%, transparent 70%)', filter: 'blur(60px)', bottom: -60, right: '20%' }}
      />

      <img
        src={welcomeIllustration}
        alt="Welcome"
        className="relative z-10"
        style={{ width: 280, height: 'auto' }}
      />

      <h1 className="relative z-10 font-lato font-bold text-[32px] leading-[40px] text-center text-[#2C3E50]">
        Welcome {reg.firstName}!
      </h1>

      <p className="relative z-10 font-lato text-[16px] leading-[26px] text-center text-[#5A6B7B]" style={{ maxWidth: 540 }}>
        Welcome to Woliba! You&apos;ll find wellness challenges, fitness and recipe
        videos, and daily tips to support your health goals. Download our iOS or
        Android app and start your wellbeing journey today.
      </p>

      <button
        type="button"
        onClick={() => dispatch(resetRegistration())}
        className="relative z-10 h-12 rounded-[6px] px-5 text-[15px] font-medium flex items-center justify-center bg-primary text-white hover:bg-primary/90 transition"
        style={{ width: 300 }}
      >
        Let&apos;s get Started
      </button>
    </div>
  );
};

export default Step8Welcome;
