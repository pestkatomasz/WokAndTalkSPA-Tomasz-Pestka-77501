import React from 'react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { LearnPage } from './components/LearnPage';
import { DictionaryPage } from './components/DictionaryPage';
import { ChallengesPage } from './components/ChallengesPage';
import { ContestsPage } from './components/ContestsPage';
import { PandasPage } from './components/PandasPage';

export default function App() {
  const [activeTab, setActiveTab] = React.useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage onTabChange={setActiveTab} />;
      case 'learn':
        return <LearnPage />;
      case 'dictionary':
        return <DictionaryPage />;
      case 'challenges':
        return <ChallengesPage />;
      case 'contests':
        return <ContestsPage />;
      case 'pandas':
        return <PandasPage />;
      default:
        return <HomePage onTabChange={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      <main>
        {renderContent()}
      </main>
    </div>
  );
}
