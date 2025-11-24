import React from 'react';
import { APP_CONTENT } from '../constants';
import { CheckCircle2, Shield, Lock, Globe, FileText, Search, UserCheck } from 'lucide-react';
import SectionHeader from './SectionHeader';

const LearningOutcomes: React.FC = () => {
  return (
    <section id="curriculum" className="py-20 bg-[#F5F9FF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Content */}
          <div className="order-2 lg:order-1">
            <SectionHeader title="What You’ll Master in 30 Days" center={false} />
            <div className="space-y-4">
              {APP_CONTENT.outcomes.map((outcome, idx) => (
                <div key={idx} className="flex items-start space-x-3 group">
                  <div className="mt-0.5 rounded-full bg-white p-0.5 shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  </div>
                  <span className="text-gray-700 font-medium text-lg group-hover:text-brand-blue transition-colors">{outcome}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-10 p-4 bg-blue-50 rounded-lg border border-blue-100 inline-block">
                <p className="text-sm text-blue-800 font-semibold">
                    💡 Includes full coverage of the latest CIPP/E Body of Knowledge (BoK) update.
                </p>
            </div>
          </div>

          {/* Right: Custom GDPR Visual */}
          <div className="relative order-1 lg:order-2 flex justify-center">
             
             {/* Background Glow */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-100 rounded-full blur-[80px] opacity-60 z-0 pointer-events-none"></div>

             {/* The Graphic Container */}
             <div className="relative z-10 w-full max-w-md aspect-square">
                
                {/* Central Shield */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-56 bg-gradient-to-br from-brand-blue to-blue-700 rounded-3xl shadow-2xl flex flex-col items-center justify-center border-4 border-white z-20">
                    <Shield className="w-20 h-20 text-white mb-2" strokeWidth={1.5} />
                    <span className="text-white font-bold text-2xl tracking-tight">GDPR</span>
                    <span className="text-blue-100 text-sm font-medium uppercase tracking-widest mt-1">Mastery</span>
                </div>

                {/* Orbiting Elements - Top Left */}
                <div className="absolute top-10 left-0 bg-white p-4 rounded-2xl shadow-lg border border-gray-50 flex items-center space-x-3 animate-float-slow">
                    <div className="bg-purple-100 p-2 rounded-lg"><Globe className="w-6 h-6 text-purple-600" /></div>
                    <div>
                        <div className="text-xs text-gray-500 font-bold uppercase">Chapter V</div>
                        <div className="text-sm font-bold text-gray-900">Intl. Transfers</div>
                    </div>
                </div>

                {/* Orbiting Elements - Top Right */}
                <div className="absolute top-4 right-4 bg-white p-4 rounded-2xl shadow-lg border border-gray-50 flex items-center space-x-3 animate-float-medium">
                    <div className="bg-orange-100 p-2 rounded-lg"><Lock className="w-6 h-6 text-orange-600" /></div>
                    <div>
                        <div className="text-xs text-gray-500 font-bold uppercase">Art. 32</div>
                        <div className="text-sm font-bold text-gray-900">Security</div>
                    </div>
                </div>

                {/* Orbiting Elements - Bottom Left */}
                <div className="absolute bottom-12 left-4 bg-white p-4 rounded-2xl shadow-lg border border-gray-50 flex items-center space-x-3 animate-float-medium" style={{animationDelay: '1s'}}>
                    <div className="bg-red-100 p-2 rounded-lg"><Search className="w-6 h-6 text-red-600" /></div>
                    <div>
                        <div className="text-xs text-gray-500 font-bold uppercase">Art. 33-34</div>
                        <div className="text-sm font-bold text-gray-900">Breach Mgmt</div>
                    </div>
                </div>

                 {/* Orbiting Elements - Bottom Right */}
                 <div className="absolute bottom-20 -right-4 bg-white p-4 rounded-2xl shadow-lg border border-gray-50 flex items-center space-x-3 animate-float-slow" style={{animationDelay: '1.5s'}}>
                    <div className="bg-green-100 p-2 rounded-lg"><UserCheck className="w-6 h-6 text-green-600" /></div>
                    <div>
                        <div className="text-xs text-gray-500 font-bold uppercase">Art. 12-23</div>
                        <div className="text-sm font-bold text-gray-900">Data Rights</div>
                    </div>
                </div>

                {/* Connecting Lines (SVG) */}
                <svg className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-20" viewBox="0 0 400 400">
                    <circle cx="200" cy="200" r="140" fill="none" stroke="#0070F3" strokeWidth="2" strokeDasharray="8 8" className="animate-spin-slow" />
                    <circle cx="200" cy="200" r="180" fill="none" stroke="#0070F3" strokeWidth="1" opacity="0.5" />
                </svg>

             </div>

             {/* Review Badge */}
             <div className="absolute bottom-0 right-10 bg-brand-navy text-white p-5 rounded-2xl shadow-xl max-w-xs z-30 transform translate-y-1/2 lg:translate-y-0">
                <p className="font-semibold text-base leading-tight">"This visual approach to teaching made the legal text stick."</p>
                <div className="mt-3 flex items-center space-x-2">
                    <div className="flex -space-x-2">
                        <div className="w-6 h-6 rounded-full bg-gray-400 border border-brand-navy"></div>
                        <div className="w-6 h-6 rounded-full bg-gray-300 border border-brand-navy"></div>
                        <div className="w-6 h-6 rounded-full bg-gray-200 border border-brand-navy"></div>
                    </div>
                    <span className="text-xs text-gray-300 font-medium">+400 Students</span>
                </div>
             </div>
          </div>

        </div>
      </div>
      
      {/* Animation Styles */}
      <style>{`
        @keyframes float-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        @keyframes float-medium {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
        }
        @keyframes spin-slow {
            from { transform: rotate(0deg); transform-origin: center; }
            to { transform: rotate(360deg); transform-origin: center; }
        }
        .animate-float-slow { animation: float-slow 4s ease-in-out infinite; }
        .animate-float-medium { animation: float-medium 3s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 60s linear infinite; }
      `}</style>
    </section>
  );
};

export default LearningOutcomes;