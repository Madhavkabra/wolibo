import api from '../api/axios';

export const verifyCompany = (companyName, password) =>
  api.post('/verify-by-company-name-and-password', {
    company_name: companyName,
    password,
  });

export const saveUserAndSendOtp = (companyId, email, firstName, lastName) =>
  api.post('/save-user-details-and-send-otp', {
    company_id: companyId,
    mail: email,
    fname: firstName,
    lname: lastName,
  });

export const verifyOtp = (otp, token) =>
  api.post('/verify-otp-for-user-registration', { otp, token });

export const resendOtp = (email) =>
  api.post('/send-otp-for-user-registration', { email });

export const completeRegistration = (data) =>
  api.post('/user-registration', data);
