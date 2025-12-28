import { useState, useEffect, useRef } from 'react';
import { Send, BookOpen } from 'lucide-react';
import { Message, Source } from '../types';
import UserMessage from './UserMessage';
import AIResponse from './AIResponse';
import TypingIndicator from './TypingIndicator';
import PagePreviewModal from './PagePreviewModal';

interface ChatInterfaceProps {
  messages: Message[];
  onNewQuestion: (query: string) => void;
}

const mockSources: Source[] = [
  {
    id: '1',
    bookName: 'Operating System Concepts',
    pageNumbers: [237, 238, 239],
    confidence: 'high',
    snippet: 'Deadlock occurs when processes are waiting for resources held by other processes...',
  },
  {
    id: '2',
    bookName: 'Modern Operating Systems',
    pageNumbers: [134, 135],
    confidence: 'high',
    snippet: 'The four necessary conditions for deadlock are: mutual exclusion, hold and wait...',
  },
  {
    id: '3',
    bookName: 'Computer Systems: A Programmer\'s Perspective',
    pageNumbers: [892],
    confidence: 'medium',
    snippet: 'Resource allocation graphs can be used to detect deadlock situations...',
  },
];

export default function ChatInterface({ messages: initialMessages, onNewQuestion }: ChatInterfaceProps) {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isTyping, setIsTyping] = useState(false);
  const [typingMessage, setTypingMessage] = useState('Scanning textbooks...');
  const [selectedSource, setSelectedSource] = useState<Source | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (messages.length > 0 && messages[messages.length - 1].type === 'user') {
      simulateAIResponse();
    }
  }, [messages]);

  const simulateAIResponse = () => {
    setIsTyping(true);
    const typingSteps = [
      { message: 'Scanning textbooks...', delay: 1000 },
      { message: 'Finding relevant pages...', delay: 1500 },
      { message: 'Generating answer...', delay: 1000 },
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < typingSteps.length) {
        setTypingMessage(typingSteps[currentStep].message);
        currentStep++;
      } else {
        clearInterval(interval);
        setIsTyping(false);

        const aiMessage: Message = {
          id: Date.now().toString(),
          type: 'ai',
          content: `Deadlock is a situation in operating systems where two or more processes are unable to proceed because each is waiting for resources held by the other. This creates a circular dependency that prevents any of the processes from continuing execution.\n\nThe four necessary conditions for deadlock are:\n1. Mutual Exclusion - Resources cannot be shared\n2. Hold and Wait - Processes hold resources while waiting for others\n3. No Preemption - Resources cannot be forcibly taken\n4. Circular Wait - A circular chain of processes exists\n\nDeadlock can be prevented, avoided, or detected and recovered from using various strategies like resource ordering, banker's algorithm, or deadlock detection algorithms.`,
          timestamp: new Date(),
          sources: mockSources,
        };

        setMessages([...messages, aiMessage]);
      }
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onNewQuestion(query);
      const userMessage: Message = {
        id: Date.now().toString(),
        type: 'user',
        content: query,
        timestamp: new Date(),
      };
      setMessages([...messages, userMessage]);
      setQuery('');
    }
  };

  const handleViewPage = (source: Source) => {
    setSelectedSource(source);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <div className="space-y-8">
            {messages.map((message) => (
              <div key={message.id}>
                {message.type === 'user' ? (
                  <UserMessage content={message.content} />
                ) : (
                  <AIResponse
                    content={message.content}
                    sources={message.sources}
                    onViewPage={handleViewPage}
                  />
                )}
              </div>
            ))}
            {isTyping && <TypingIndicator message={typingMessage} />}
            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <form onSubmit={handleSubmit}>
            <div className="flex items-center bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 focus-within:ring-2 focus-within:ring-indigo-500 transition-all duration-300">
              <BookOpen className="ml-4 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask a follow-up question..."
                className="flex-1 px-4 py-4 outline-none text-gray-900 dark:text-white placeholder-gray-400 bg-transparent"
              />
              <button
                type="submit"
                disabled={!query.trim() || isTyping}
                className="mr-2 p-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-lg hover:from-indigo-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </form>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
            AI answers may contain errors. Always verify important information.
          </p>
        </div>
      </div>

      {selectedSource && (
        <PagePreviewModal
          source={selectedSource}
          onClose={() => setSelectedSource(null)}
        />
      )}
    </div>
  );
}
