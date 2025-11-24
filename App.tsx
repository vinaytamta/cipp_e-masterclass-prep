import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import TargetAudience from './components/TargetAudience';
import LearningOutcomes from './components/LearningOutcomes';
import Deliverables from './components/Deliverables';
import Testimonials from './components/Testimonials';
import Bonuses from './components/Bonuses';
import Guarantee from './components/Guarantee';
import ValueStack from './components/ValueStack';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <ProblemSolution />
        <TargetAudience />
        <LearningOutcomes />
        <Deliverables />
        <Testimonials />
        <Bonuses />
        <Guarantee />
        <ValueStack />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default App;