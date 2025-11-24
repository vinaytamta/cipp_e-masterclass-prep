import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer>
        {/* Bottom CTA Section */}
        <section className="py-24 bg-brand-navy text-white text-center">
            <div className="max-w-4xl mx-auto px-4">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Start Your CIPP/E Preparation Today</h2>
                <p className="text-xl text-gray-300 mb-10">Daily lessons, mocks, and 5 professional-grade bonuses included.</p>
                <button className="px-10 py-5 bg-white text-brand-navy text-lg font-bold rounded-xl shadow-lg hover:bg-brand-yellow transition-colors duration-300">
                    Enroll Now — Start Your 30-Day Journey
                </button>
            </div>
        </section>

        {/* Legal Footer */}
        <div className="bg-black py-8 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
                <p className="mb-4">&copy; {new Date().getFullYear()} CIPP/E Masterclass. All rights reserved.</p>
                <div className="flex justify-center space-x-6">
                    <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-white transition-colors">Contact Support</a>
                </div>
                <p className="mt-8 text-xs text-gray-600 max-w-2xl mx-auto">
                    Disclaimer: This course is not affiliated with, endorsed by, or connected to the International Association of Privacy Professionals (IAPP). CIPP/E is a trademark of IAPP.
                </p>
            </div>
        </div>
    </footer>
  );
};

export default Footer;