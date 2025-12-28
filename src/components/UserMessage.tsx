import { User } from 'lucide-react';

interface UserMessageProps {
  content: string;
}

export default function UserMessage({ content }: UserMessageProps) {
  return (
    <div className="flex items-start space-x-3 justify-end max-w-4xl ml-auto animate-slideInRight">
      <div className="flex-1 max-w-2xl">
        <div className="bg-gradient-to-br from-indigo-600 to-blue-600 text-white rounded-2xl shadow-lg p-5">
          <p className="text-white leading-relaxed">{content}</p>
        </div>
      </div>
      <div className="flex-shrink-0 w-10 h-10 bg-gray-700 rounded-xl flex items-center justify-center shadow-md">
        <User className="w-5 h-5 text-white" />
      </div>

      <style>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slideInRight {
          animation: slideInRight 0.4s ease-out;
        }
      `}</style>
    </div>
  );
}
