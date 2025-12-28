import { Moon, Sun, Search, Brain } from 'lucide-react';
import { View } from '../App';

interface NavbarProps {
    currentView: View;
    setCurrentView: (view: View) => void;
    theme: 'light' | 'dark';
    toggleTheme: () => void;
}

export default function Navbar({ currentView, setCurrentView, theme, toggleTheme }: NavbarProps) {
    const navItemClass = (view: View) => `
    relative px-3 py-2 text-sm font-medium transition-colors duration-200
    ${currentView === view
            ? 'text-indigo-600 dark:text-indigo-400'
            : 'text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400'
        }
  `;

    return (
        <nav className="border-b border-gray-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <button
                        onClick={() => setCurrentView('hero')}
                        className="flex items-center space-x-2 group outline-none"
                    >
                        <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-lg flex items-center justify-center transform group-hover:scale-105 transition-transform duration-200 shadow-md group-hover:shadow-indigo-500/30">
                            <Brain className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-semibold text-gray-900 dark:text-white text-lg group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            Textura AI
                        </span>
                    </button>

                    <div className="flex items-center space-x-1 md:space-x-4">
                        <div className="hidden md:flex items-center space-x-1 border-r border-gray-200 dark:border-slate-700 pr-4 mr-1">
                            <button
                                onClick={() => setCurrentView('hero')}
                                className={navItemClass('hero')}
                            >
                                Home
                                {currentView === 'hero' && (
                                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-full"></span>
                                )}
                            </button>
                            <button
                                onClick={() => setCurrentView('about')}
                                className={navItemClass('about')}
                            >
                                About
                                {currentView === 'about' && (
                                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-full"></span>
                                )}
                            </button>
                            <button
                                onClick={() => setCurrentView('contact')}
                                className={navItemClass('contact')}
                            >
                                Contact
                                {currentView === 'contact' && (
                                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-full"></span>
                                )}
                            </button>
                        </div>

                        <button
                            onClick={() => setCurrentView('upload')}
                            className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${currentView === 'upload'
                                ? 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300'
                                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800'
                                }`}
                        >
                            <Search className="w-4 h-4" />
                            <span>Query Library</span>
                        </button>

                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                            aria-label="Toggle theme"
                        >
                            {theme === 'light' ? (
                                <Moon className="w-5 h-5" />
                            ) : (
                                <Sun className="w-5 h-5 text-yellow-400" />
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
