import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProblemSection from '../components/ProblemSection';
import SolutionSection from '../components/SolutionSection';
import LearningSection from '../components/LearningSection';
import Footer from '../components/Footer';

const LandingPage = () => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <main style={{ flex: 1 }}>
                <Hero />
                <LearningSection />
                <ProblemSection />
                <SolutionSection />
            </main>
            <Footer />
        </div>
    );
};

export default LandingPage;
