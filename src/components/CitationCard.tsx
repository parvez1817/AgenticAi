import { BookOpen, FileText, ExternalLink, Award } from 'lucide-react';
import { Source } from '../types';

interface CitationCardProps {
  source: Source;
  index: number;
  onViewPage?: (source: Source) => void;
}

const confidenceBadgeColors = {
  high: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  medium: 'bg-amber-100 text-amber-700 border-amber-200',
  low: 'bg-gray-100 text-gray-700 border-gray-200',
};

const confidenceLabels = {
  high: 'High Relevance',
  medium: 'Medium Relevance',
  low: 'Low Relevance',
};

export default function CitationCard({ source, index, onViewPage }: CitationCardProps) {
  const pageNumbersText =
    source.pageNumbers.length === 1
      ? `Page ${source.pageNumbers[0]}`
      : source.pageNumbers.length === 2
      ? `Pages ${source.pageNumbers[0]}-${source.pageNumbers[1]}`
      : `Pages ${source.pageNumbers[0]}-${source.pageNumbers[source.pageNumbers.length - 1]}`;

  return (
    <div
      className="group bg-white rounded-xl border border-gray-200 p-4 hover:border-indigo-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer animate-staggeredFadeIn"
      style={{
        animationDelay: `${index * 100}ms`,
        animationFillMode: 'forwards',
      }}
      onClick={() => onViewPage?.(source)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start space-x-3 flex-1">
          <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-lg flex items-center justify-center group-hover:from-indigo-200 group-hover:to-blue-200 transition-colors">
            <BookOpen className="w-5 h-5 text-indigo-600" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-gray-900 group-hover:text-indigo-700 transition-colors mb-1">
              {source.bookName}
            </h4>
            <div className="flex items-center space-x-2">
              <FileText className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600 font-medium">{pageNumbersText}</span>
            </div>
          </div>
        </div>
        <div className={`px-2 py-1 rounded-full text-xs font-semibold border flex items-center space-x-1 ${confidenceBadgeColors[source.confidence]}`}>
          <Award className="w-3 h-3" />
          <span>{confidenceLabels[source.confidence]}</span>
        </div>
      </div>

      {source.snippet && (
        <p className="text-sm text-gray-600 line-clamp-2 mb-3 pl-13">
          {source.snippet}
        </p>
      )}

      <div className="flex items-center space-x-2 pl-13">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onViewPage?.(source);
          }}
          className="px-3 py-1.5 text-sm font-medium text-indigo-700 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors flex items-center space-x-1"
        >
          <FileText className="w-4 h-4" />
          <span>View Page</span>
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors flex items-center space-x-1"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Open Source</span>
        </button>
      </div>

      <style>{`
        @keyframes staggeredFadeIn {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-staggeredFadeIn {
          opacity: 0;
          animation: staggeredFadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}
