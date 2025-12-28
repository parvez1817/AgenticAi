import { Sparkles } from 'lucide-react';

const loadingMessages = [
  "Scanning textbooks...",
  "Finding relevant pages...",
  "Generating answer..."
];

export default function TypingIndicator({ message = loadingMessages[0] }) {
  return (
    <div className="flex items-start space-x-3 max-w-4xl animate-fadeIn">
      <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-xl flex items-center justify-center shadow-md">
        <Sparkles className="w-5 h-5 text-white" />
      </div>
      <div className="flex-1 bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center space-x-2 mb-3">
          <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full">
            AI Answer
          </span>
        </div>
        <div className="flex items-center space-x-2 text-gray-600">
          <span className="text-sm font-medium">{message}</span>
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
