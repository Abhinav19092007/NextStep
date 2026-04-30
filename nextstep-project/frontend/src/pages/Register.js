import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { userAPI } from '../services/api';
import { signInWithPopup } from 'firebase/auth';
import { getFirebaseAuth, googleProvider, isFirebaseConfigured } from '../services/firebase';

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    educationLevel: '12th',
    stream: '',
  });

  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState('');
  const [error, setError] = useState('');

  const onChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await userAPI.register(formData);
      if (res.data?.success && res.data?.token) {
        localStorage.setItem('token', res.data.token);
        navigate('/dashboard', { replace: true });
        return;
      }

      setError(res.data?.message || 'Registration failed');
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        'Registration failed';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const onOAuth = async () => {
    setError('');
    setOauthLoading('google');
    try {
      if (!isFirebaseConfigured()) {
        throw new Error('Firebase OAuth is not configured yet.');
      }

      const auth = getFirebaseAuth();
      const result = await signInWithPopup(auth, googleProvider);
      const idToken = await result.user.getIdToken();

      const res = await userAPI.oauth(idToken);
      if (res.data?.success && res.data?.token) {
        localStorage.setItem('token', res.data.token);
        navigate('/dashboard', { replace: true });
        return;
      }
      throw new Error(res.data?.message || 'OAuth failed');
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        'OAuth failed';
      setError(message);
    } finally {
      setOauthLoading('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-xl mx-auto">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Create Your Account</h1>
          <p className="text-gray-600 mt-2">
            Register to get personalized career guidance.
          </p>
        </div>

        <div className="card">
          <div className="space-y-3 mb-6">
            <button
              type="button"
              className="btn-secondary w-full"
              onClick={onOAuth}
              disabled={oauthLoading === 'google'}
            >
              {oauthLoading === 'google' ? 'Connecting...' : 'Continue with Google'}
            </button>
            <div className="flex items-center gap-4">
              <div className="h-px bg-gray-200 flex-1" />
              <span className="text-xs text-gray-500">or register with email</span>
              <div className="h-px bg-gray-200 flex-1" />
            </div>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700" htmlFor="name">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                className="input-field"
                value={formData.name}
                onChange={onChange}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="input-field"
                value={formData.email}
                onChange={onChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                className="input-field"
                value={formData.password}
                onChange={onChange}
                placeholder="Create a password"
                minLength={6}
                required
              />
            </div>

            <div className="space-y-2">
              <label
                className="text-sm font-medium text-gray-700"
                htmlFor="educationLevel"
              >
                Education Level
              </label>
              <select
                id="educationLevel"
                name="educationLevel"
                className="input-field"
                value={formData.educationLevel}
                onChange={onChange}
              >
                <option value="10th">10th</option>
                <option value="12th">12th</option>
                <option value="diploma">diploma</option>
                <option value="graduation">graduation</option>
                <option value="postgraduation">postgraduation</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700" htmlFor="stream">
                Stream
              </label>
              <input
                id="stream"
                name="stream"
                className="input-field"
                value={formData.stream}
                onChange={onChange}
                placeholder="e.g. Computer Science"
              />
            </div>

            {error ? (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            ) : null}

            <button type="submit" className="btn-primary w-full" disabled={loading}>
              {loading ? 'Registering...' : 'Register'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;

