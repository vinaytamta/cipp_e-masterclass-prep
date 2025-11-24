import React from 'react';
import { APP_CONTENT } from '../constants';
import SectionHeader from './SectionHeader';
import { Gift } from 'lucide-react';

const Bonuses: React.FC = () => {
  return (
    <section className="py-24 bg-[#FCFAFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
            title="5 Professional Guides Included Free" 
            subtitle="Real-world templates and guides to help you beyond the exam."
        />
        
        <div className="grid md:grid-cols-3 gap-8 mb-8">
           {APP_CONTENT.bonuses.slice(0, 3).map((bonus, idx) => (
               <BonusCard key={idx} bonus={bonus} />
           ))}
        </div>
        <div className="grid md:grid-cols-2 gap-8 md:w-2/3 mx-auto">
           {APP_CONTENT.bonuses.slice(3, 5).map((bonus, idx) => (
               <BonusCard key={idx + 3} bonus={bonus} />
           ))}
        </div>
      </div>
    </section>
  );
};

const BonusCard: React.FC<{ bonus: typeof APP_CONTENT.bonuses[0] }> = ({ bonus }) => (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-purple-100 hover:shadow-xl transition-shadow duration-300 relative overflow-hidden group">
        <div className="absolute top-0 right-0 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
            FREE BONUS
        </div>
        <div className="mb-6 p-4 bg-purple-50 rounded-full w-20 h-20 flex items-center justify-center group-hover:scale-110 transition-transform">
            {bonus.icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">{bonus.title}</h3>
        <ul className="space-y-2">
            {bonus.bullets.map((b, i) => (
                <li key={i} className="flex items-start text-sm text-gray-600">
                    <span className="mr-2 text-purple-500">•</span>
                    {b}
                </li>
            ))}
        </ul>
    </div>
);

export default Bonuses;