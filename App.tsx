
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ConceptSection from './components/ConceptSection';
import Visualization from './components/Visualization';
import CodeSnippets from './components/CodeSnippets';
import ResearchPapers from './components/ResearchPapers';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900 font-sans">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Hero />
        <ConceptSection />
        <Visualization />
        <CodeSnippets />
        <ResearchPapers />
      </main>
      <Footer />
    </div>
  );
};

export default App;
