import { useState, useEffect } from 'react';
import { Send, BookOpen, Sparkles } from 'lucide-react';

interface HeroProps {
  onSearch: (query: string) => void;
}

const suggestionQuestions = [
  "What is a regular expression?",
  "Explain deadlock in OS",
  "How does photosynthesis work?",
  "What is the OSI model?",
  "Explain binary search trees",
  "What is machine learning?"
];

export default function Hero({ onSearch }: HeroProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    onSearch(suggestion);
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-16 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-200/30 dark:bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-200/30 dark:bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div
        className={`relative max-w-4xl w-full transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
      >
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 mb-6 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-800 rounded-full">
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="text-sm font-medium text-indigo-900 dark:text-indigo-200">
              AI-Powered Academic Assistant
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            From question to citation{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              without hesitation.
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            An AI-powered assistant that finds exact answers from your textbooks — with page numbers.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mb-8">
          <div
            className={`relative transition-all duration-300 ${isFocused
              ? 'ring-2 ring-indigo-500 shadow-2xl shadow-indigo-100 dark:shadow-indigo-900/20'
              : 'shadow-xl hover:shadow-2xl dark:shadow-slate-900/50'
              } rounded-2xl`}
          >
            <div className="flex items-center bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-transparent dark:border-slate-700">
              <BookOpen className="ml-6 w-6 h-6 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Ask a question… e.g., 'In which books is deadlock explained?'"
                className="flex-1 px-4 py-6 text-lg outline-none text-gray-900 dark:text-white placeholder-gray-400 bg-transparent"
              />
              <button
                type="submit"
                disabled={!query.trim()}
                className="mr-3 p-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-xl hover:from-indigo-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </form>

        <div className="flex flex-wrap justify-center gap-3">
          {suggestionQuestions.slice(0, 6).map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className={`px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-full text-sm text-gray-700 dark:text-gray-300 hover:border-indigo-300 dark:hover:border-indigo-500 hover:text-indigo-700 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-slate-700 transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm hover:shadow-md ${isVisible ? 'animate-fadeIn' : 'opacity-0'
                }`}
              style={{
                animationDelay: `${index * 100}ms`,
                animationFillMode: 'forwards',
              }}
            >
              {suggestion}
            </button>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Trusted by students worldwide</p>
          <div className="flex items-center justify-center space-x-8 text-gray-400 dark:text-gray-500">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5" />
              <span className="text-sm font-medium">1000+ Books Indexed</span>
            </div>
            <div className="w-1 h-1 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5" />
              <span className="text-sm font-medium">AI-Powered Search</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}
