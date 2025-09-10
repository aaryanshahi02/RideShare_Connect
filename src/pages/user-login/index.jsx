import React from 'react';
import LoginForm from './components/LoginForm';
import TrustPanel from './components/TrustPanel';
import MobileTrustSection from './components/MobileTrustSection';

const UserLogin = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex min-h-screen">
        {/* Left Panel - Login Form */}
        <div className="flex-1 flex items-center justify-center p-4 lg:p-8">
          <div className="w-full max-w-md">
            <LoginForm />
            <MobileTrustSection />
          </div>
        </div>

        {/* Right Panel - Trust & Marketing Content (Desktop Only) */}
        <TrustPanel />
      </div>
    </div>
  );
};

export default UserLogin;