import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BASE_URL } from '../config';

const ResetPassword = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    } else {
      toast.error('Email not found. Please try again.', {
        position: 'top-center',
        autoClose: 1500,
      });
      navigate('/forgot-password');
    }
  }, [location, navigate]);

  const validateForm = () => {
    const newErrors = {};
    if (!otp.trim()) newErrors.otp = 'OTP is required';
    if (!newPassword.trim()) newErrors.newPassword = 'New password is required';
    else if (newPassword.length < 6) newErrors.newPassword = 'Password must be at least 6 characters';
    if (!confirmPassword.trim()) newErrors.confirmPassword = 'Confirm your password';
    else if (newPassword !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    try {
      setSubmitting(true);
      const res = await axios.post(`${BASE_URL}/forgetPassword`, {
        email,
        otp,
        password: newPassword,
        confirmPassword,
      });
      console.log(res);
      
      toast.success('Password reset successfully!', {
        position: 'top-center',
        autoClose: 1500,
      });

      setTimeout(() => navigate('/signin'), 2200);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to reset password. Try again.';
      toast.error(msg, {
        position: 'top-center',
        autoClose: 1500,
      });

      if (msg.toLowerCase().includes("otp")) {
        setErrors((prev) => ({ ...prev, otp: msg }));
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="reset-password-section" style={{ backgroundColor: '#fff', padding: '60px 0' }}>
      <div className="container">
        <h2 className="text-center mb-5" style={{ fontWeight: '600', color: '#000' }}>Reset Password</h2>
        <div className="row justify-content-center">
          <div className="col-md-6">
            <form
              onSubmit={handleSubmit}
              className="p-4 shadow-sm"
              style={{ backgroundColor: '#f8f8f8', borderRadius: '8px' }}
            >
              <div className="form-group mb-3">
                <label className="form-label">Gmail</label>
                <input type="email" className="form-control" value={email} readOnly />
              </div>
              <div className="form-group mb-3">
                <label className="form-label">Enter OTP</label>
                <input
                  type="text"
                  className={`form-control ${errors.otp ? 'is-invalid' : ''}`}
                  placeholder="Enter the OTP sent to your email"
                  value={otp}
                  onChange={(e) => {
                    setOtp(e.target.value);
                    setErrors({ ...errors, otp: '' });
                  }}
                />
                {errors.otp && <div className="text-danger mt-1">{errors.otp}</div>}
              </div>
              <div className="form-group mb-3">
                <label className="form-label">New Password</label>
                <input
                  type="password"
                  className={`form-control ${errors.newPassword ? 'is-invalid' : ''}`}
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    setErrors({ ...errors, newPassword: '' });
                  }}
                />
                {errors.newPassword && <div className="text-danger mt-1">{errors.newPassword}</div>}
              </div>
              <div className="form-group mb-4">
                <label className="form-label">Confirm Password</label>
                <input
                  type="password"
                  className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                  placeholder="Re-enter new password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setErrors({ ...errors, confirmPassword: '' });
                  }}
                />
                {errors.confirmPassword && <div className="text-danger mt-1">{errors.confirmPassword}</div>}
              </div>

              <button
                type="submit"
                className="btn btn-dark w-100"
                style={{ borderRadius: '30px' }}
                disabled={submitting}
              >
                {submitting ? 'Please wait...' : 'Reset Password'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResetPassword;
