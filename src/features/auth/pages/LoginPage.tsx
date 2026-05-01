'use client';

import { LoginForm } from '../components/LoginForm';
import { AuthLayout } from '@/shared/layout/AuthLayout';

export default function LoginPage() {
  return (
    <AuthLayout>
      <div className="flex min-h-screen">
        {/* Left Section - Login Form */}
        <div className="w-full lg:w-1/2 bg-muted/30 flex flex-col justify-center px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-8 sm:py-12">
          <div className="w-full max-w-md mx-auto">
            {/* Logo */}
            <div className="flex items-center space-x-2 mb-8 sm:mb-10 lg:mb-12">
              <div className="w-10 h-10 bg-primary rounded flex items-center justify-center flex-shrink-0">
                <span className="text-primary-foreground font-bold text-lg">CC</span>
              </div>
              <span className="font-bold text-lg sm:text-xl text-foreground">CompassionCareStaffing</span>
            </div>

            {/* Welcome Section */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4">
              Welcome back,
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground mb-8 sm:mb-10">
              Log in to manage your staffing requests and care coordination.
            </p>

            {/* Login Form */}
            <LoginForm />

            {/* Security Banner */}
            <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-3">
              <svg
                className="w-5 h-5 text-green-600 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
              <p className="text-sm text-green-800">
                Secure access for verified healthcare partners only.
              </p>
            </div>
          </div>
        </div>

        {/* Right Section - Image */}
        <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-blue-50 via-purple-50/50 to-pink-50/30 overflow-hidden">
          {/* Healthcare image placeholder - using a more realistic gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-100/40 via-primary/10 to-purple-100/30">
            {/* Decorative elements to simulate healthcare setting */}
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              <div className="text-center p-8">
                <svg
                  className="w-64 h-64 mx-auto text-primary/15"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Overlay Box */}
          <div className="absolute bottom-6 right-6 xl:bottom-8 xl:right-8 bg-gray-800/90 backdrop-blur-sm rounded-lg p-4 xl:p-6 max-w-xs shadow-xl">
            <div className="flex items-start space-x-3">
              <svg
                className="w-5 h-5 xl:w-6 xl:h-6 text-green-500 flex-shrink-0 mt-0.5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <div>
                <p className="text-white font-semibold text-base xl:text-lg mb-1">
                  Trusted by 500+ clinics
                </p>
                <p className="text-gray-300 text-xs xl:text-sm">
                  Simplifying healthcare staffing nationwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}

