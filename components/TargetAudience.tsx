import React from 'react';
import { APP_CONTENT } from '../constants';
import SectionHeader from './SectionHeader';
import { ArrowRight } from 'lucide-react';

const TargetAudience: React.FC = () => {
  // We'll reorganize the content slightly to fit the bento grid
  const mainProfiles = APP_CONTENT.audience.slice(0, 1); // IT (Large)
  const secondaryProfiles = APP_CONTENT.audience.slice(1, 3); // Compliance, Legal (Small)
  const tertiaryProfiles = APP_CONTENT.audience.slice(3, 5); // HR, Audit (Small)
  const finalProfile = APP_CONTENT.audience.slice(5, 6); // Career Switchers (Large)

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
           <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Who This Course Is For
              </h2>
              <p className="text-lg text-gray-600">
                The CIPP/E sits at the intersection of law, technology, and business operations.
              </p>
           </div>
           <div className="hidden md:block pb-2">
              <span className="text-sm font-semibold text-brand-blue uppercase tracking-wider">Join 500+ Professionals</span>
           </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* 1. Large Card: IT & Security */}
            {mainProfiles.map((item, idx) => (
                <div key={`main-${idx}`} className="lg:col-span-2 bg-blue-50 rounded-3xl p-8 flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                        {React.cloneElement(item.icon as React.ReactElement, { className: "w-32 h-32 text-brand-blue" })}
                    </div>
                    <div className="relative z-10">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-brand-blue mb-6">
                            {item.icon}
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{item.title}</h3>
                        <p className="text-gray-600 font-medium">{item.desc}</p>
                    </div>
                </div>
            ))}

            {/* 2 & 3. Small Cards: Compliance & Legal */}
            {secondaryProfiles.map((item, idx) => (
                <div key={`sec-${idx}`} className="lg:col-span-1 bg-white border border-gray-100 shadow-sm rounded-3xl p-6 hover:border-brand-blue hover:shadow-md transition-all duration-300">
                    <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-gray-700 mb-4">
                        {item.icon}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
            ))}

            {/* 4 & 5. Small Cards: HR & Audit */}
            {tertiaryProfiles.map((item, idx) => (
                <div key={`tert-${idx}`} className="lg:col-span-1 bg-white border border-gray-100 shadow-sm rounded-3xl p-6 hover:border-brand-blue hover:shadow-md transition-all duration-300">
                    <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-gray-700 mb-4">
                        {item.icon}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
            ))}

            {/* 6. Large High-Contrast Card: Career Switchers */}
            {finalProfile.map((item, idx) => (
                <div key={`final-${idx}`} className="lg:col-span-2 bg-brand-navy rounded-3xl p-8 flex flex-col justify-between text-white hover:shadow-xl transition-shadow duration-300 relative overflow-hidden group">
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-blue rounded-full blur-3xl opacity-20"></div>
                    <div className="relative z-10 flex items-start justify-between">
                        <div>
                            <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center mb-6">
                                {item.icon}
                            </div>
                            <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                            <p className="text-gray-300 font-medium">{item.desc}</p>
                        </div>
                        <div className="hidden sm:block">
                             <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-brand-navy transition-all">
                                <ArrowRight className="w-5 h-5" />
                             </div>
                        </div>
                    </div>
                </div>
            ))}

        </div>
      </div>
    </section>
  );
};

export default TargetAudience;