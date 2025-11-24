import React from 'react';
import { APP_CONTENT } from '../constants';
import SectionHeader from './SectionHeader';

const ProblemSolution: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
            title="CIPP/E Isn’t Difficult. It’s Disorganized." 
            subtitle="Don't let the volume of information stop you from getting certified."
        />
        
        <div className="grid md:grid-cols-3 gap-8">
          {APP_CONTENT.painPoints.map((item, idx) => (
            <div key={idx} className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="mb-6 bg-white w-14 h-14 rounded-xl flex items-center justify-center shadow-sm border border-gray-100">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;