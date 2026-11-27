import React, { useState } from 'react';
import { X, Smartphone, ArrowRight, ShieldCheck, KeyRound, Eye, EyeOff, Lock, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext.tsx';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { loginWithMobile, checkMobilePinStatus, generateOtp, lastGeneratedOtp } = useAuth();
  const [mobileNumber, setMobileNumber] = useState('');
  const [fullName, setFullName] = useState('');
  const [otp, setOtp] = useState('');
  const [securityPin, setSecurityPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [hasExistingPin, setHasExistingPin] = useState(false);
  const [isExistingAccount, setIsExistingAccount] = useState(false);
  const [isResetPin, setIsResetPin] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [isCheckingMobile, setIsCheckingMobile] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = mobileNumber.replace(/\D/g, '').slice(-10);
    if (clean.length !== 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    setIsCheckingMobile(true);
    try {
      const status = await checkMobilePinStatus(clean);
      setIsExistingAccount(status.exists);
      setHasExistingPin(status.hasPin);
      if (status.fullName) {
        setFullName(status.fullName);
      }
      setIsResetPin(false);
      generateOtp(clean);
      setOtpSent(true);
    } finally {
      setIsCheckingMobile(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPin = securityPin.replace(/\D/g, '').slice(0, 4);
    if (cleanPin.length !== 4) {
      setError('Please enter a 4-digit numeric Security PIN.');
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      await loginWithMobile(
        mobileNumber,
        otp.trim(),
        cleanPin,
        fullName.trim() || undefined,
        isResetPin
      );
      setOtp('');
      setSecurityPin('');
      setOtpSent(false);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to verify OTP & Security PIN');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div className="w-full max-w-sm rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Modal Top */}
        <div className="bg-gradient-to-r from-red-700 to-amber-700 px-5 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-amber-300" />
            <div>
              <span className="font-bold text-sm tracking-wide block leading-tight">
                Mandali Member Sign In / Sign Up
              </span>
              <span className="text-[10px] text-amber-200 block">
                Protected by OTP & 4-Digit Security PIN
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-red-100 hover:text-white hover:bg-red-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5">
          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div className="p-3 bg-amber-50 border border-amber-200/80 rounded-xl text-xs text-amber-900 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>
                  Sign in or sign up with your mobile OTP and a 4-digit Security PIN to access protected member information and community tools.
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  10-Digit Mobile Number
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs font-semibold text-slate-400">+91</span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="98XXXXXXXX"
                    className="w-full text-xs p-2.5 pl-11 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 font-mono tracking-wider bg-white text-slate-900 placeholder:text-slate-400 font-medium"
                  />
                </div>
              </div>

              {error && <p className="text-xs text-red-600 font-medium">{error}</p>}

              <button
                type="submit"
                disabled={isCheckingMobile}
                className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-sm flex items-center justify-center gap-1.5 transition active:scale-[0.98] disabled:opacity-50"
              >
                <span>{isCheckingMobile ? 'Checking Account...' : 'Send OTP & Continue to PIN'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-600">Code sent to <strong>+91 {mobileNumber}</strong></span>
                <button
                  type="button"
                  onClick={() => {
                    setOtpSent(false);
                    setError('');
                  }}
                  className="text-red-600 font-semibold hover:underline"
                >
                  Change Number
                </button>
              </div>

              {/* Dev simulated OTP helper */}
              {lastGeneratedOtp && (
                <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-lg flex items-center justify-between text-xs">
                  <span className="text-amber-900">
                    Verification OTP: <strong className="font-mono text-sm text-red-700 ml-1">{lastGeneratedOtp.code}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setOtp(lastGeneratedOtp.code)}
                    className="px-2 py-0.5 bg-amber-200 hover:bg-amber-300 text-amber-900 rounded font-semibold text-[11px]"
                  >
                    Auto-fill OTP
                  </button>
                </div>
              )}

              {!isExistingAccount && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-red-600" />
                    <span>Your Full Name (New Member Sign Up)</span>
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Ramesh Gowda"
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 bg-white text-slate-900 placeholder:text-slate-400 font-medium"
                  />
                </div>
              )}

              {/* Step 1: 6-Digit OTP */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  1. Enter 6-Digit OTP *
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="123456"
                  className="w-full text-center text-base font-mono tracking-widest p-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 bg-white text-slate-900 placeholder:text-slate-400 font-semibold"
                />
              </div>

              {/* Step 2: 4-Digit Security PIN */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-red-600" />
                    <span>
                      {hasExistingPin && !isResetPin
                        ? '2. Enter 4-Digit Security PIN *'
                        : isResetPin
                        ? '2. Set New 4-Digit Security PIN *'
                        : '2. Create 4-Digit Security PIN *'}
                    </span>
                  </label>

                  {hasExistingPin && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsResetPin(!isResetPin);
                        setError('');
                      }}
                      className="text-[11px] font-bold text-red-600 hover:text-red-700 hover:underline"
                    >
                      {isResetPin ? 'Use Existing PIN' : 'Forgot / Reset PIN?'}
                    </button>
                  )}
                </div>

                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type={showPin ? 'text' : 'password'}
                    inputMode="numeric"
                    required
                    maxLength={4}
                    value={securityPin}
                    onChange={(e) => setSecurityPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    placeholder="•••• (4 digits)"
                    className="w-full text-center text-base font-mono tracking-[0.4em] py-2 pl-9 pr-10 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 bg-white text-slate-900 placeholder:text-slate-400 placeholder:tracking-normal font-extrabold"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPin(!showPin)}
                    className="absolute right-2.5 top-2 p-1 text-slate-400 hover:text-slate-700 rounded"
                    title={showPin ? 'Hide Security PIN' : 'Show Security PIN'}
                  >
                    {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                <p className="text-[10px] text-slate-500 leading-snug">
                  {hasExistingPin && !isResetPin
                    ? 'Enter your 4-digit Security PIN registered with this mobile number.'
                    : isResetPin
                    ? 'Your verified OTP will update your account with this new 4-digit Security PIN.'
                    : 'Choose a 4-digit numeric Security PIN to protect your Mandali login.'}
                </p>
              </div>

              {error && (
                <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white font-bold text-xs shadow-sm disabled:opacity-50 transition active:scale-[0.98]"
              >
                {isLoading ? 'Verifying OTP & Security PIN...' : 'VERIFY OTP & SECURITY PIN'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
