import React from 'react';
import { ShieldCheck } from 'lucide-react';

const Guarantee: React.FC = () => {
  return (
    <section className="py-20 bg-[#F2FFF6] border-y border-green-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          
          <div className="flex-shrink-0">
            <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center border-4 border-white shadow-sm">
                <ShieldCheck className="w-16 h-16 text-green-600" />
            </div>
          </div>

          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">60-Day Money Back Guarantee</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Follow the roadmap, complete at least 50% of the material, and if you don’t see tangible results — we refund 100%. No questions asked.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Guarantee;