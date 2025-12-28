import { useState } from 'react';
import { Search, BookOpen, Sparkles, Database, CheckCircle } from 'lucide-react';
import { Book } from '../types';

interface UploadSectionProps {
  onSearch?: (query: string) => void;
}

export default function UploadSection({ onSearch }: UploadSectionProps) {
  const [query, setQuery] = useState('');
  const [results] = useState<Book[]>([
    {
      id: '1',
      title: 'Operating System Concepts',
      uploadedAt: new Date(),
      pageCount: 945,
      status: 'ready'
    },
    {
      id: '2',
      title: 'Introduction to Algorithms',
      uploadedAt: new Date(),
      pageCount: 1312,
      status: 'ready'
    },
    {
      id: '3',
      title: 'Artificial Intelligence: A Modern Approach',
      uploadedAt: new Date(),
      pageCount: 1152,
      status: 'ready'
    }
  ]);

  const handleQuery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    if (onSearch) {
      onSearch(query);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 opacity-0 animate-slideUp" style={{ animationDelay: '0.1s' }}>
          <div className="inline-flex items-center space-x-2 mb-4 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-800 rounded-full">
            <Database className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="text-sm font-medium text-indigo-900 dark:text-indigo-200">Knowledge Base</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Query Your Library
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Ask precise questions across your entire collection to find exactly what you need.
          </p>
        </div>

        <div
          className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-gray-100 dark:border-slate-700 p-8 md:p-12 text-center opacity-0 animate-slideUp"
          style={{ animationDelay: '0.2s' }}
        >
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleQuery} className="relative">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-6 w-6 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                </div>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="block w-full pl-12 pr-4 py-5 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-600 rounded-xl text-lg text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm"
                  placeholder="e.g., In which books is deadlock explained?"
                />
              </div>

              <button
                type="submit"
                className="mt-6 px-8 py-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-xl font-bold text-lg hover:from-indigo-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-indigo-500/25 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center mx-auto space-x-2"
              >
                <Sparkles className="w-5 h-5" />
                <span>Query Me</span>
              </button>
            </form>
          </div>
        </div>

        {/* Results / Library Content Area */}
        <div
          className="mt-16 opacity-0 animate-slideUp"
          style={{ animationDelay: '0.3s' }}
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <BookOpen className="w-6 h-6 mr-3 text-indigo-600" />
            Most Searched Topics
          </h2>
          <div className="grid gap-4">
            {results.map((book, index) => (
              <div
                key={book.id}
                className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-5 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-between group"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/50 rounded-lg flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">{book.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Indexed • {book.pageCount} pages
                    </p>
                  </div>
                </div>
                <div className="flex items-center text-emerald-600 dark:text-emerald-500 text-sm font-medium">
                  <CheckCircle className="w-4 h-4 mr-1.5" />
                  <span>Active Content</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      <style>{`
@keyframes slideIn {
          from {
    opacity: 0;
    transform: translateY(20px);
  }
          to {
    opacity: 1;
    transform: translateY(0);
  }
}
        .animate-slideIn {
  animation: slideIn 0.5s ease-out forwards;
}
`}</style>
    </div>
  );
}
