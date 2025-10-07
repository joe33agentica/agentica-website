import React, { useEffect, useState } from 'react';
import { CheckCircle, Mail, Shield } from 'lucide-react';

const UnsubscribePage = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #3b82f6 0%, transparent 50%), 
                           radial-gradient(circle at 75% 75%, #1e40af 0%, transparent 50%)`
        }}></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-float-delayed"></div>

      <div className={`max-w-md w-full text-center transition-all duration-1000 transform ${
        isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}>
        {/* Privacy Shield Icon */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-2xl">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Your privacy is important to us
        </h1>

        {/* Logo Area */}
        <div className="mb-8 flex justify-center">
          <div className="flex items-center space-x-3">
            <div className="relative flex items-center justify-center">
              <img
                src="/logo_agentica.jpg"
                alt="Agentica Solutions Logo"
                className="w-14 h-14 rounded-lg transition-all duration-300" />
            </div>
            <span className="text-2xl font-bold text-white">
              AGENTICA
            </span>
          </div>
        </div>

        {/* Success Message */}
        <div className="mb-8">
          <p className="text-xl md:text-2xl text-white">
            You have <span className="text-blue-400 font-semibold">successfully</span> unsubscribed
          </p>
        </div>

        {/* Additional Information */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/20">
          <div className="flex items-center justify-center mb-4">
            <Mail className="w-6 h-6 text-blue-400 mr-2" />
            <span className="text-white font-medium">Email Preferences Updated</span>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">
            You will no longer receive marketing emails from Agentica Solutions. 
            This change may take up to 24 hours to take effect.
          </p>
        </div>

        {/* Footer Actions */}
        <div className="space-y-4">
          <p className="text-slate-400 text-sm">
            Changed your mind? You can always resubscribe by contacting us.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="/"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-slate-900 rounded-xl font-semibold hover:bg-slate-100 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Return to Homepage
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-slate-900 transition-all duration-300"
            >
              Contact Support
            </a>
          </div>
        </div>

        {/* Legal Notice */}
        <div className="mt-8 pt-6 border-t border-white/20">
          <p className="text-slate-400 text-xs">
            This unsubscribe request has been processed in accordance with our Privacy Policy. 
            You may still receive transactional emails related to your account or services.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UnsubscribePage;