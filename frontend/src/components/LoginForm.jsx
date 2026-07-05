import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, AlertCircle } from 'lucide-react';
import authService from '../services/authService';
import { useAuth } from '../context/AuthContext';
import Button from './Button';

export default function LoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();

  // Inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Loading & Error States
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [shake, setShake] = useState(false);

  // Input Refs for focusing
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  
  // Validation States
  const [errors, setErrors] = useState({
    email: '',
    password: ''
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('expired') === 'true') {
      setServerError('Session expired. Please login again.');
    }
  }, []);

  // Simple Email Regex Validation
  const validateEmail = (val) => {
    const clean = (val || '').trim();
    if (!clean) return 'Email address is required.';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(clean)) return 'Please enter a valid email address.';
    return '';
  };

  // Password Validation
  const validatePassword = (val) => {
    const clean = (val || '').trim();
    if (!clean) return 'Password is required.';
    if (clean.length < 8) return 'Password must be at least 8 characters long.';
    return '';
  };

  const handleBlur = (field) => {
    if (field === 'email') {
      setErrors(prev => ({ ...prev, email: validateEmail(email) }));
    }
    if (field === 'password') {
      setErrors(prev => ({ ...prev, password: validatePassword(password) }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    // Trigger validations
    const emailErr = validateEmail(cleanEmail);
    const passErr = validatePassword(cleanPassword);

    if (emailErr || passErr) {
      setErrors({ email: emailErr, password: passErr });
      setShake(true);
      setTimeout(() => setShake(false), 500);
      if (emailErr) {
        emailRef.current?.focus();
      } else if (passErr) {
        passwordRef.current?.focus();
      }
      return;
    }

    setLoading(true);
    try {
      // API call to authenticate
      const result = await authService.login(cleanEmail, cleanPassword, rememberMe);
      
      // Update global context authentication state
      login(result.token, result.user);
      
      // Redirect
      navigate('/');
    } catch (err) {
      setServerError(err.message || 'Login failed. Please check your network or credentials.');
      setPassword(''); // Clear password only
      setShake(true);
      setTimeout(() => setShake(false), 500);
      passwordRef.current?.focus();
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 text-left transition-all ${shake ? 'animate-shake' : ''}`}>
      {/* 1. Server Error Alert */}
      {serverError && (
        <div className="bg-rose-50 border border-rose-200 text-rose-800 p-3 rounded-xl flex items-start gap-2.5 text-xs font-semibold animate-in fade-in slide-in-from-top-1 duration-150">
          <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      {/* 2. Email Address Input */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-700">Email Address</label>
        <div className="relative flex items-center">
          <Mail className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
          <input
            ref={emailRef}
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
            }}
            onBlur={() => handleBlur('email')}
            placeholder="name@example.com"
            disabled={loading}
            className={`
              w-full pl-9 pr-4 py-2 border rounded-lg text-xs font-semibold text-slate-700 placeholder-slate-400
              focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 transition-all duration-150
              ${errors.email ? 'border-rose-300 focus:ring-rose-500 focus:border-rose-500' : 'border-slate-200'}
            `}
          />
        </div>
        {errors.email && (
          <p className="text-[10px] text-rose-600 font-semibold flex items-center gap-1">
            <span>{errors.email}</span>
          </p>
        )}
      </div>

      {/* 3. Password Input */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center">
          <label className="text-xs font-bold text-slate-700">Password</label>
          <a href="#forgot" className="text-[10px] font-bold text-brand-600 hover:text-brand-700 hover:underline">
            Forgot password?
          </a>
        </div>
        <div className="relative flex items-center">
          <Lock className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
          <input
            ref={passwordRef}
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors(prev => ({ ...prev, password: '' }));
            }}
            onBlur={() => handleBlur('password')}
            placeholder="••••••••"
            disabled={loading}
            className={`
              w-full pl-9 pr-10 py-2 border rounded-lg text-xs font-semibold text-slate-700 placeholder-slate-400
              focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 transition-all duration-150
              ${errors.password ? 'border-rose-300 focus:ring-rose-500 focus:border-rose-500' : 'border-slate-200'}
            `}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 text-slate-400 hover:text-slate-600 focus:outline-none"
            tabIndex="-1"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
        {errors.password && (
          <p className="text-[10px] text-rose-600 font-semibold flex items-center gap-1">
            <span>{errors.password}</span>
          </p>
        )}
      </div>

      {/* 4. Remember me */}
      <div className="flex items-center">
        <input
          id="remember-me"
          type="checkbox"
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
          className="h-3.5 w-3.5 text-brand-600 focus:ring-brand-500 border-slate-300 rounded"
        />
        <label htmlFor="remember-me" className="ml-2 block text-[10px] font-bold text-slate-500 select-none">
          Remember me for 30 days
        </label>
      </div>

      {/* 5. Submit Button */}
      <Button
        type="submit"
        variant="primary"
        className="w-full py-2.5 text-xs font-bold bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-500/10"
        isLoading={loading}
      >
        Sign in to PrepAgent
      </Button>
    </form>
  );
}
