import React, { useEffect, useState } from 'react';
import { Mail, Phone, Building2, Sparkles, Code2, Cpu, Database, Wifi, Zap } from 'lucide-react';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Decorative Elements - Navy Blue Shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-900 to-blue-800 rounded-full transform translate-x-48 -translate-y-48 opacity-90"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-blue-900 to-blue-700 rounded-full transform -translate-x-40 translate-y-40 opacity-80"></div>
      
      {/* Subtle Dot Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 grid grid-cols-8 gap-2">
          {Array.from({ length: 32 }).map((_, i) => (
            <div key={i} className="w-1 h-1 bg-blue-900 rounded-full"></div>
          ))}
        </div>
        <div className="absolute bottom-32 right-32 grid grid-cols-6 gap-2">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="w-1 h-1 bg-blue-800 rounded-full"></div>
          ))}
        </div>
      </div>

      {/* Floating Tech Icons */}
      <div className="absolute inset-0 pointer-events-none">
        <Sparkles className="absolute top-32 left-1/4 w-6 h-6 text-blue-300 animate-pulse delay-300" />
        <Code2 className="absolute top-48 right-1/3 w-7 h-7 text-blue-400 animate-pulse delay-700" />
        <Cpu className="absolute bottom-40 left-1/3 w-6 h-6 text-blue-300 animate-pulse delay-1000" />
        <Database className="absolute top-64 right-1/4 w-5 h-5 text-blue-400 animate-pulse delay-500" />
        <Wifi className="absolute bottom-32 right-1/2 w-6 h-6 text-blue-300 animate-pulse delay-1200" />
        <Zap className="absolute top-40 right-1/5 w-5 h-5 text-blue-400 animate-pulse delay-800" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-8">
        <div className={`max-w-4xl w-full text-center transform transition-all duration-1500 ${
          isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
        }`}>
          
          {/* Logo Section */}
          <div className={`mb-12 transform transition-all duration-1000 delay-300 ${
            isLoaded ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
          }`}>
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-white rounded-2xl shadow-2xl"></div>
              <img 
                src="/IIC logo.png" 
                alt="Committee Logo" 
                className="relative w-32 h-32 mx-auto object-contain p-4 hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          {/* Title Section - SIH × ANVESHANA */}
          <div className={`mb-16 transform transition-all duration-1000 delay-500 ${
            isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            <h1 className="text-6xl md:text-7xl font-black text-gray-900 mb-4 tracking-tight">
              SIH <span className="text-blue-900">×</span> ANVESHANA
            </h1>
            <div className="h-1 w-24 bg-blue-900 mx-auto rounded-full mb-6"></div>
            <p className="text-xl md:text-2xl text-gray-600 font-medium">
              Innovation Beyond Boundaries
            </p>
            <p className="text-lg text-gray-500 mt-2">
              Competition Login Details
            </p>
          </div>

          {/* Information Cards Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            
            {/* College Code Card */}
            <div className={`transform transition-all duration-1000 delay-600 ${
              isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
            }`}>
              <div className="bg-white border-2 border-gray-100 rounded-2xl p-8 hover:border-blue-200 hover:shadow-xl transition-all duration-300 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-blue-50 to-transparent rounded-bl-3xl"></div>
                <div className="flex items-center justify-center mb-6">
                  <div className="p-4 bg-gradient-to-r from-blue-900 to-blue-800 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    <Building2 className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">College Code</h3>
                <div className="text-4xl font-black text-blue-900 bg-blue-50 px-6 py-4 rounded-xl border-2 border-blue-100">
                  6314
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className={`transform transition-all duration-1000 delay-800 ${
              isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
            }`}>
              <div className="bg-white border-2 border-gray-100 rounded-2xl p-8 hover:border-blue-200 hover:shadow-xl transition-all duration-300 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-blue-50 to-transparent rounded-bl-3xl"></div>
                <div className="flex items-center justify-center mb-6">
                  <div className="p-4 bg-gradient-to-r from-blue-900 to-blue-800 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Email Address</h3>
                <div className="text-lg font-semibold text-blue-900 bg-blue-50 px-4 py-3 rounded-xl border-2 border-blue-100 break-all">
                  principal.nmiet.edu.in
                </div>
              </div>
            </div>

            {/* Contact Card */}
            <div className={`transform transition-all duration-1000 delay-1000 ${
              isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
            }`}>
              <div className="bg-white border-2 border-gray-100 rounded-2xl p-8 hover:border-blue-200 hover:shadow-xl transition-all duration-300 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-blue-50 to-transparent rounded-bl-3xl"></div>
                <div className="flex items-center justify-center mb-6">
                  <div className="p-4 bg-gradient-to-r from-blue-900 to-blue-800 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Details</h3>
                <div className="space-y-3">
                  <div className="text-lg font-semibold text-gray-700">S.N Sapali</div>
                  <div className="text-lg font-semibold text-blue-900 bg-blue-50 px-4 py-3 rounded-xl border-2 border-blue-100">
                    +91 94235 82575
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Animation */}
          <div className={`mt-16 transform transition-all duration-1000 delay-1200 ${
            isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            <div className="flex justify-center space-x-3">
              <div className="w-3 h-3 bg-blue-900 rounded-full animate-bounce"></div>
              <div className="w-3 h-3 bg-blue-800 rounded-full animate-bounce delay-100"></div>
              <div className="w-3 h-3 bg-blue-700 rounded-full animate-bounce delay-200"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;