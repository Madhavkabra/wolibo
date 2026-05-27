import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'woli_registration';

const loadFromStorage = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

const defaultState = {
  currentStep: 1,
  companyName: '',
  companyPassword: '',
  companyId: null,
  email: '',
  firstName: '',
  lastName: '',
  token: null,
  otp: '',
  otpDigits: ['', '', '', '', '', ''],
  otpTimerStart: null,
  password: '',
  birthday: '',
  phoneNumber: '',
  acceptedTerms: false,
  areasOfInterest: [],
  wellbeingPillars: [],
  loading: false,
  error: null,
};

const initialState = loadFromStorage() || defaultState;

const registrationSlice = createSlice({
  name: 'registration',
  initialState,
  reducers: {
    setStep(state, action) {
      state.currentStep = action.payload;
    },
    setCompanyDetails(state, action) {
      state.companyName = action.payload.companyName;
      state.companyPassword = action.payload.companyPassword;
    },
    setCompanyVerified(state, action) {
      state.companyId = action.payload.companyId;
      state.currentStep = 2;
    },
    setUserDetails(state, action) {
      state.email = action.payload.email;
      state.firstName = action.payload.firstName;
      state.lastName = action.payload.lastName;
    },
    setToken(state, action) {
      state.token = action.payload;
    },
    setOtp(state, action) {
      state.otp = action.payload;
    },
    setOtpDigits(state, action) {
      state.otpDigits = action.payload;
    },
    setOtpTimerStart(state, action) {
      state.otpTimerStart = action.payload;
    },
    setCredentials(state, action) {
      state.password = action.payload.password;
      state.birthday = action.payload.birthday;
      state.phoneNumber = action.payload.phoneNumber;
      state.acceptedTerms = action.payload.acceptedTerms;
    },
    setAreasOfInterest(state, action) {
      state.areasOfInterest = action.payload;
    },
    setWellbeingPillars(state, action) {
      state.wellbeingPillars = action.payload;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
    resetRegistration() {
      localStorage.removeItem(STORAGE_KEY);
      return defaultState;
    },
  },
});

export const {
  setStep,
  setCompanyDetails,
  setCompanyVerified,
  setUserDetails,
  setToken,
  setOtp,
  setOtpDigits,
  setOtpTimerStart,
  setCredentials,
  setAreasOfInterest,
  setWellbeingPillars,
  setLoading,
  setError,
  resetRegistration,
} = registrationSlice.actions;

export default registrationSlice.reducer;
