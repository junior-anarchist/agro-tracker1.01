'use client';

import { useState, useRef, useEffect } from 'react';
import { useMarketTrends, useAIConfig } from '@/hooks/useAI';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface AIChatWidgetProps {
  commodity?: string;
  region?: string;
}

const SUGGESTED_QUESTIONS = [
  'What factors are driving current maize prices?',
  'Should I store my coffee harvest for later sale?',
  'What is the best time to plant maize in Rift Valley?',
  'How will weather patterns affect tea production this quarter?',
];

export function AIChatWidget({ commodity = 'general', region = 'Kenya' }: AIChatWidgetProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m your AI agricultural advisor. Ask me about market trends, price forecasts, crop recommendations, or farming best practices.',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const trendsMutation = useMarketTrends();
  const { isConfigured } = useAIConfig();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    if (isConfigured) {
      try {
        const result = await trendsMutation.mutateAsync({
          commodity: commodity,
          region: region,
          prices: [],
        });

        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: result.success
            ? result.data?.content || 'I analyzed your question but could not generate a response.'
            : result.error || 'Sorry, I encountered an error. Please try again.',
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, aiMessage]);
      } catch {
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: 'Sorry, I encountered an error. Please try again.',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    } else {
      const fallbackMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'AI is not configured. Set QWEN_API_KEY to enable AI-powered insights and responses.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, fallbackMessage]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestedQuestion = (question: string) => {
    setInput(question);
  };

  return (
    <>
      {isOpen ? (
        <div className="fixed bottom-24 right-8 w-96 h-[500px] bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant flex flex-col z-50">
          <div className="p-4 border-b border-outline-variant bg-primary-container rounded-t-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">smart_toy</span>
                <h3 className="font-headline-md text-headline-md text-primary">AI Assistant</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <span className="material-symbols-outlined text-primary">close</span>
              </button>
            </div>
            {!isConfigured && (
              <p className="text-xs text-primary/70 mt-2">
                AI not configured. Showing fallback responses.
              </p>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-primary text-white rounded-br-sm'
                      : 'bg-surface-container-high text-on-surface rounded-bl-sm'
                  }`}
                >
                  <p className="text-body-md font-body-md whitespace-pre-wrap">{message.content}</p>
                  <span
                    className={`text-[10px] mt-1 block ${
                      message.role === 'user' ? 'text-white/60' : 'text-secondary'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            {trendsMutation.isPending && (
              <div className="flex justify-start">
                <div className="bg-surface-container-high rounded-xl px-4 py-3 rounded-bl-sm">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary animate-spin">sync</span>
                    <span className="text-body-md text-secondary">Analyzing...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="px-4 pb-2">
              <p className="text-xs text-secondary mb-2">Suggested questions:</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_QUESTIONS.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestedQuestion(question)}
                    className="text-xs bg-surface-container-high hover:bg-primary-container text-on-surface px-3 py-1.5 rounded-full transition-colors"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="p-4 border-t border-outline-variant">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about market trends, prices, farming..."
                className="flex-1 bg-surface-container-low border-none rounded-full px-4 py-2 text-body-md focus:ring-2 focus:ring-primary/20 placeholder:text-secondary"
                disabled={trendsMutation.isPending}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || trendsMutation.isPending}
                className="p-2 bg-primary text-white rounded-full hover:bg-forest-muted disabled:opacity-50 transition-colors"
              >
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-24 right-8 w-14 h-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform z-50 group"
        >
          <span className="material-symbols-outlined">smart_toy</span>
          <span className="absolute right-20 bg-primary text-white px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-label-md whitespace-nowrap shadow-md">
            AI Assistant
          </span>
        </button>
      )}
    </>
  );
}
