import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import ChatInterface from './components/ChatInterface';
import UploadSection from './components/UploadSection';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import About from './components/About';
import Contact from './components/Contact';
import { Message } from './types';

export type View = 'hero' | 'chat' | 'upload' | 'about' | 'contact';

function App() {
  const [currentView, setCurrentView] = useState<View>('hero');
  const [messages, setMessages] = useState<Message[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  // Update localStorage and html class when theme changes
  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleSearch = (query: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: query,
      timestamp: new Date(),
    };
    setMessages([userMessage]);
    setCurrentView('chat');
  };

  const handleNewQuestion = (query: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: query,
      timestamp: new Date(),
    };
    setMessages([...messages, userMessage]);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-900 dark:to-slate-950`}>
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main>
        {currentView === 'hero' && <Hero onSearch={handleSearch} />}
        {currentView === 'chat' && (
          <ChatInterface messages={messages} onNewQuestion={handleNewQuestion} />
        )}
        {currentView === 'upload' && <UploadSection onSearch={handleSearch} />}
        {currentView === 'about' && <About />}
        {currentView === 'contact' && <Contact />}
      </main>

      <Footer />
    </div>
  );
}

export default App;
