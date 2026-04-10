import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import SearchPage from './pages/SearchPage';
import Post from './pages/Post';
import Reels from './pages/Reels';
import More from './pages/More';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'search':
        return <SearchPage />;
      case 'post':
        return <Post />;
      case 'reels':
        return <Reels />;
      case 'more':
        return <More />;
      default:
        return <Home />;
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="flex-1 pb-16 md:pb-0 overflow-auto">
          {renderContent()}
        </main>
      </div>
    </AuthProvider>
  );
}

export default App;
