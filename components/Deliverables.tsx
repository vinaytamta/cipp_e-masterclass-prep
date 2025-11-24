import React from 'react';
import { APP_CONTENT } from '../constants';
import SectionHeader from './SectionHeader';

const Deliverables: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Everything You Need to Pass" />
        
        <div className="grid md:grid-cols-2 gap-8">
          {APP_CONTENT.deliverables.map((item, idx) => (
            <div key={idx} className="flex items-start p-6 bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-100 transition-all">
              <div className="flex-shrink-0 p-3 bg-blue-50 rounded-full text-brand-blue">
                {item.icon}
              </div>
              <div className="ml-5">
                <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Deliverables;