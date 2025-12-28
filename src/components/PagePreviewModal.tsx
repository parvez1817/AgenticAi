import { X, BookOpen, FileText, ChevronLeft, ChevronRight } from 'lucide-react';
import { Source } from '../types';
import { useEffect } from 'react';

interface PagePreviewModalProps {
  source: Source;
  onClose: () => void;
}

export default function PagePreviewModal({ source, onClose }: PagePreviewModalProps) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden animate-scaleIn">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-indigo-50 to-blue-50">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{source.bookName}</h2>
              <p className="text-sm text-gray-600 flex items-center space-x-1">
                <FileText className="w-4 h-4" />
                <span>
                  Page{source.pageNumbers.length > 1 ? 's' : ''}{' '}
                  {source.pageNumbers.join(', ')}
                </span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="bg-gray-50 rounded-xl p-8 border border-gray-200 mb-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                Page {source.pageNumbers[0]}
              </span>
              <div className="flex items-center space-x-2">
                <button className="p-2 rounded-lg hover:bg-gray-200 transition-colors">
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-2 rounded-lg hover:bg-gray-200 transition-colors">
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-inner p-8 min-h-[400px] border border-gray-200">
              <div className="prose prose-gray max-w-none">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Section: Deadlock in Operating Systems
                </h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  A <mark className="bg-yellow-200 px-1">deadlock</mark> is a situation in which
                  two or more competing actions are each waiting for the other to finish, and thus
                  neither ever does. In an operating system, a deadlock occurs when a process or
                  thread enters a waiting state because a requested system resource is held by
                  another waiting process, which in turn is waiting for another resource held by
                  another waiting process.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  For a <mark className="bg-yellow-200 px-1">deadlock</mark> situation to arise,
                  the following four conditions must hold simultaneously in a system:
                </p>
                <ol className="list-decimal list-inside space-y-2 text-gray-700 mb-4">
                  <li>
                    <strong>Mutual Exclusion:</strong> At least one resource must be held in a
                    non-shareable mode.
                  </li>
                  <li>
                    <strong>Hold and Wait:</strong> A process must be holding at least one resource
                    and waiting to acquire additional resources.
                  </li>
                  <li>
                    <strong>No Preemption:</strong> Resources cannot be forcibly removed from
                    processes holding them.
                  </li>
                  <li>
                    <strong>Circular Wait:</strong> A circular chain of processes exists where each
                    process holds resources needed by the next process in the chain.
                  </li>
                </ol>
                <p className="text-gray-700 leading-relaxed">
                  {source.snippet}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium transition-colors">
              Download Page
            </button>
            <button className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-lg hover:from-indigo-700 hover:to-blue-700 font-medium transition-colors">
              View Full Book
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
