import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { BASE_URL } from '../config';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.email) {
      setEmail(location.state.email);
    }
  }, [location]);

  const validateEmail = (value) => {
    if (!value.trim()) return 'Email is required';
    if (!/^\S+@\S+\.\S+$/.test(value)) return 'Enter a valid email address';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      await axios.post(`${BASE_URL}/sendOTP`, { email });

      toast.success('OTP sent to your email', {
        position: 'top-center',
        autoClose: 1500,
      });

      setTimeout(() => {
        navigate('/resetpassword', { state: { email } });
      }, 2200);
    } catch (err) {
      const msg = err.response?.data?.message || 'Something went wrong';
      toast.error(msg, {
        position: 'top-center',
        autoClose: 1500,
      });
    }
  };

  return (
    <section style={{ padding: '60px 20px', backgroundColor: '#f9f9f9' }}>
      <div
        style={{
          maxWidth: '500px',
          margin: '0 auto',
          background: '#fff',
          padding: '35px',
          borderRadius: '10px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
        }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '25px', fontWeight: 700 }}>
          Forgot Password
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-medium">
              Enter your email address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-control"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              placeholder="example@domain.com"
              style={{ padding: '10px' }}
            />
            {error && <div className="text-danger mt-1">{error}</div>}
          </div>

          <button
            type="submit"
            className="btn btn-dark w-100"
            style={{ padding: '12px', fontWeight: 500 }}
          >
            Send OTP
          </button>

          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <Link to="/signin" className="text-decoration-none text-dark">
              ← Back to Sign In
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ForgotPassword;
