import React from 'react';
import { APP_CONTENT } from '../constants';
import SectionHeader from './SectionHeader';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
            title="Real Learners. Real Results." 
            subtitle="25+ learners have cleared CIPP/E through this system."
        />
        
        <div className="grid md:grid-cols-3 gap-8">
          {APP_CONTENT.testimonials.map((t, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col relative">
              <Quote className="absolute top-6 right-6 text-blue-100 w-10 h-10" />
              <div className="flex items-center space-x-4 mb-6">
                <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-brand-blue" />
                <div>
                    <h4 className="font-bold text-gray-900">{t.name}</h4>
                    <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
              <p className="text-gray-700 italic flex-grow leading-relaxed">"{t.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;