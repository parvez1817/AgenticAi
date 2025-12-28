import { Sparkles } from 'lucide-react';
import { Source } from '../types';
import CitationCard from './CitationCard';

interface AIResponseProps {
  content: string;
  sources?: Source[];
  onViewPage?: (source: Source) => void;
}

export default function AIResponse({ content, sources, onViewPage }: AIResponseProps) {
  return (
    <div className="flex items-start space-x-3 max-w-4xl animate-slideIn">
      <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-xl flex items-center justify-center shadow-md">
        <Sparkles className="w-5 h-5 text-white" />
      </div>
      <div className="flex-1">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-4 border border-gray-100">
          <div className="flex items-center space-x-2 mb-4">
            <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full">
              AI Answer
            </span>
          </div>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-800 leading-relaxed whitespace-pre-line">
              {content}
            </p>
          </div>
        </div>

        {sources && sources.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-700 px-1">
              Sources & Citations
            </h3>
            {sources.map((source, index) => (
              <CitationCard
                key={source.id}
                source={source}
                index={index}
                onViewPage={onViewPage}
              />
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slideIn {
          animation: slideIn 0.4s ease-out;
        }
      `}</style>
    </div>
  );
}
