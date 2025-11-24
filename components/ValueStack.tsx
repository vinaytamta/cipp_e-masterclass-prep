import React from 'react';
import { APP_CONTENT } from '../constants';
import { Check } from 'lucide-react';

const ValueStack: React.FC = () => {
  return (
    <section id="value-stack" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-navy rounded-3xl p-8 md:p-12 shadow-2xl text-white relative overflow-hidden">
          {/* Decorative gradients */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-3xl opacity-20 -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-yellow rounded-full blur-3xl opacity-10 -ml-16 -mb-16"></div>

          <div className="relative z-10 text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Get Today</h2>
            <p className="text-gray-300">Join the masterclass and secure your future.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-4 mb-12 relative z-10">
            <div className="space-y-3">
                <h3 className="font-semibold text-brand-yellow mb-2 uppercase tracking-wide text-sm">Course Material</h3>
                {APP_CONTENT.deliverables.slice(0, 4).map((d, i) => (
                    <div key={i} className="flex items-center space-x-3">
                        <div className="bg-blue-600/30 p-1 rounded-full"><Check className="w-4 h-4 text-white" /></div>
                        <span className="text-gray-100">{d.title}</span>
                    </div>
                ))}
            </div>
            <div className="space-y-3">
                <h3 className="font-semibold text-brand-yellow mb-2 uppercase tracking-wide text-sm">Bonuses Included</h3>
                {APP_CONTENT.bonuses.slice(0, 4).map((b, i) => (
                    <div key={i} className="flex items-center space-x-3">
                        <div className="bg-purple-600/30 p-1 rounded-full"><Check className="w-4 h-4 text-purple-200" /></div>
                        <span className="text-gray-100">{b.title}</span>
                    </div>
                ))}
            </div>
          </div>

          <div className="border-t border-gray-700 pt-10 text-center relative z-10">
            <div className="flex flex-col items-center justify-center">
                <div className="text-gray-400 text-lg line-through mb-1">Total Value: ₹49,999</div>
                <div className="text-5xl md:text-6xl font-bold text-white mb-6">₹4,999</div>
                <button className="w-full md:w-auto px-10 py-5 bg-brand-yellow text-brand-navy text-lg font-bold rounded-xl shadow-lg hover:bg-yellow-400 hover:scale-105 transition-all duration-300">
                    Enroll Now — Get Instant Access
                </button>
                <p className="mt-4 text-sm text-gray-400">Secure 256-bit encrypted payment</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueStack;