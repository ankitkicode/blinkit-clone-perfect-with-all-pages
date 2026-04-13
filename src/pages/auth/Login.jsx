import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuthStore } from '../../store';
import { useLocationStore } from '../../store';
import { users } from '../../data/users';

const Login = () => {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { detectLocation, isDetectingLocation } = useLocationStore();

  const handlePhoneSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (phone.length === 10) {
        // Store phone and navigate to OTP
        useAuthStore.getState().setPhone(phone);
        navigate('/auth/otp');
      } else {
        setError('Please enter a valid 10-digit phone number');
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleLocationDetect = () => {
    detectLocation();
  };

  const handleGuestLogin = () => {
    // Login as guest user
    const guestUser = {
      id: 'guest',
      name: 'Guest User',
      email: 'guest@example.com',
      phone: phone || '0000000000',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&face=center',
      isVerified: false,
      isPlusMember: false,
      joinDate: new Date().toISOString(),
      walletBalance: 0,
      credits: 0,
      defaultAddress: null,
      preferences: {
        notifications: true,
        emailOffers: false,
        smsUpdates: false,
        language: 'en'
      }
    };
    
    useAuthStore.getState().login(guestUser);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-xl font-bold tracking-tight">BN</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Welcome to BasketNow
            </h1>
            <p className="text-gray-600">
              Get groceries delivered in 10 minutes
            </p>
          </div>

          {/* Location Detection */}
          <div className="mb-6">
            <Button
              variant="outline"
              className="w-full"
              onClick={handleLocationDetect}
              disabled={isDetectingLocation}
            >
              <MapPin className="w-4 h-4 mr-2" />
              {isDetectingLocation ? 'Detecting Location...' : 'Detect My Location'}
            </Button>
          </div>

          {/* Login Form */}
          <form onSubmit={handlePhoneSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter your phone number
              </label>
              <Input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                placeholder="9876543210"
                maxLength={10}
                error={error}
                helperText="We'll send you a verification code"
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              loading={isLoading}
              disabled={phone.length !== 10}
            >
              Continue
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">or</span>
            </div>
          </div>

          {/* Guest Login */}
          <Button
            variant="ghost"
            className="w-full"
            onClick={handleGuestLogin}
          >
            Continue as Guest
          </Button>

          {/* Terms */}
          <p className="text-xs text-gray-500 text-center mt-6">
            By continuing, you agree to our{' '}
            <Link to="/terms" className="text-primary-600 hover:underline">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link to="/privacy" className="text-primary-600 hover:underline">
              Privacy Policy
            </Link>
          </p>
        </div>

        {/* Sign Up Link */}
        <div className="text-center mt-6">
          <p className="text-gray-600">
            New to BasketNow?{' '}
            <Link to="/auth/signup" className="text-primary-600 hover:underline font-medium">
              Create an account
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;