import { configureStore } from '@reduxjs/toolkit';
import registrationReducer from './slices/registrationSlice';

const STORAGE_KEY = 'woli_registration';

const store = configureStore({
  reducer: {
    registration: registrationReducer,
  },
});

store.subscribe(() => {
  const { registration } = store.getState();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(registration));
  } catch {}
});

export default store;
