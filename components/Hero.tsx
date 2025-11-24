import React from 'react';
import { APP_CONTENT } from '../constants';
import { ArrowRight, CheckCircle, Play, Lock } from 'lucide-react';

const Hero: React.FC = () => {
  const { hero } = APP_CONTENT;

  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 bg-white overflow-hidden">
      {/* Background Decorative Blob */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50 z-0 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text */}
          <div className="flex flex-col space-y-8">
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold text-gray-900 leading-[1.2] tracking-tight">
              {hero.heading}
            </h1>
            
            <h2 className="text-xl sm:text-2xl text-gray-600 font-normal leading-relaxed lg:w-3/4">
              {hero.subhead}
            </h2>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6 text-sm font-medium text-gray-700">
              {hero.features.map((feature, idx) => (
                <div key={idx} className="flex items-center space-x-2">
                  <div className="text-brand-blue">{feature.icon}</div>
                  <span>{feature.text}</span>
                </div>
              ))}
            </div>

            {/* Price Block */}
            <div className="flex items-end space-x-4">
              <span className="text-4xl font-bold text-gray-900">{hero.price}</span>
              <span className="text-lg text-gray-400 line-through mb-1">{hero.originalPrice}</span>
              <span className="bg-brand-yellow text-brand-navy text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
                Limited Offer
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#value-stack"
                className="inline-flex justify-center items-center px-8 py-4 bg-brand-blue text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 transition-all duration-300 transform hover:-translate-y-1 shadow-blue-500/30"
              >
                Enroll Now — Start Prep
              </a>
              <a 
                href="#curriculum"
                className="inline-flex justify-center items-center px-8 py-4 bg-transparent text-gray-700 font-medium rounded-lg hover:text-brand-blue transition-colors group"
              >
                View Curriculum <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Column: Visual */}
          <div className="relative">
            <div className="relative rounded-2xl bg-gray-900 p-2 shadow-2xl transform lg:rotate-2 hover:rotate-0 transition-transform duration-500 border border-gray-800">
                {/* Simulated Laptop/Screen Header */}
                <div className="bg-gray-800 h-8 rounded-t-lg flex items-center px-4 space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                
                {/* Screen Content: Custom Course UI Mockup */}
                <div className="bg-white rounded-b-lg overflow-hidden h-[320px] sm:h-[400px] relative flex">
                    
                    {/* Sidebar (Course Modules) - Hidden on very small screens */}
                    <div className="hidden sm:flex w-1/3 bg-gray-50 border-r border-gray-200 flex-col">
                        <div className="p-4 border-b border-gray-100">
                             <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">My Progress</div>
                             <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                                <div className="bg-green-500 h-full w-[35%]"></div>
                             </div>
                             <div className="text-[10px] text-right mt-1 text-gray-500 font-medium">35% Complete</div>
                        </div>
                        <div className="flex-1 overflow-y-auto">
                            {[
                                { title: "1. Intro to CIPP/E", active: true, duration: "12 min" },
                                { title: "2. EU Institutions", active: false, duration: "25 min" },
                                { title: "3. GDPR Framework", active: false, duration: "45 min" },
                                { title: "4. Key Definitions", active: false, duration: "30 min" },
                                { title: "5. Processing Data", active: false, duration: "18 min" },
                                { title: "6. Data Rights", active: false, duration: "22 min" },
                            ].map((item, i) => (
                                <div key={i} className={`p-3 border-b border-gray-50 flex items-start space-x-3 transition-colors ${item.active ? 'bg-blue-50/50 border-l-4 border-l-brand-blue' : 'hover:bg-gray-50'}`}>
                                     <div className="mt-0.5">
                                        {item.active ? (
                                            <div className="bg-brand-blue rounded-full p-0.5">
                                                <Play className="w-2.5 h-2.5 text-white fill-current" />
                                            </div>
                                        ) : (
                                            <Lock className="w-3.5 h-3.5 text-gray-400" />
                                        )}
                                     </div>
                                     <div className="flex-1">
                                        <div className={`text-xs font-semibold leading-tight ${item.active ? 'text-brand-blue' : 'text-gray-600'}`}>{item.title}</div>
                                        <div className="text-[10px] text-gray-400 mt-1">{item.duration}</div>
                                     </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Main Content Area (Video Player) */}
                    <div className="flex-1 flex flex-col bg-gray-50">
                         {/* Header */}
                         <div className="bg-white px-5 py-3 border-b border-gray-200 flex justify-between items-center shadow-sm z-10">
                            <div>
                                <h3 className="text-sm font-bold text-gray-900">1. Introduction to CIPP/E</h3>
                                <div className="flex items-center space-x-2 mt-0.5">
                                    <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-medium">Video</span>
                                    <span className="text-[10px] text-gray-500">Part 1 of 6</span>
                                </div>
                            </div>
                         </div>
                         
                         {/* Video Player Placeholder */}
                         <div className="flex-1 p-4 md:p-6 flex items-center justify-center">
                            <div className="w-full h-full bg-gray-900 rounded-lg shadow-lg relative group cursor-pointer overflow-hidden flex flex-col">
                                {/* Video Screen Area */}
                                <div className="flex-1 relative bg-gradient-to-br from-gray-800 to-black">
                                     <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-16 h-16 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-blue transition-all duration-300">
                                            <Play className="w-6 h-6 text-white fill-white ml-1" />
                                        </div>
                                     </div>
                                     <div className="absolute bottom-4 left-4 text-white text-xs font-medium bg-black/50 px-2 py-1 rounded">
                                        12:45 / 45:00
                                     </div>
                                </div>
                                {/* Progress Bar */}
                                <div className="h-1 bg-gray-700 w-full">
                                    <div className="h-full bg-red-600 w-1/3"></div>
                                </div>
                            </div>
                         </div>
                    </div>

                    {/* Floating Sticker */}
                    <div className="absolute bottom-6 right-6 bg-white p-3 md:p-4 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100 flex items-center space-x-3 animate-bounce-slow z-20 max-w-[200px] md:max-w-none">
                        <div className="bg-green-100 p-2 rounded-full flex-shrink-0">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wide">Included</p>
                            <p className="text-sm font-bold text-gray-900 leading-tight">30-Day Study Plan</p>
                        </div>
                    </div>
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;