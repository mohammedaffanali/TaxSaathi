import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, X, Send, ArrowRight, Bot } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Badge, Card, Button } from '@/components/ui';

export type ControlledActionType =
  | 'OPEN_TAX_JOURNEY'
  | 'REVIEW_AIS'
  | 'OPEN_DOCUMENTS'
  | 'OPEN_CALCULATOR'
  | 'COMPARE_REGIMES'
  | 'OPEN_TAX_HEALTH'
  | 'OPEN_ERROR_DECODER'
  | 'CHECK_REFUND';

const actionRouteMap: Record<ControlledActionType, { title: string; path: string; btnText: string }> = {
  OPEN_TAX_JOURNEY: { title: 'My Tax Journey', path: '/workflow', btnText: 'Start Journey' },
  REVIEW_AIS: { title: 'AIS & 26AS Reconciliation', path: '/ais', btnText: 'Review AIS Mismatch' },
  OPEN_DOCUMENTS: { title: 'Pre-Filing Document Center', path: '/documents', btnText: 'Check Documents' },
  OPEN_CALCULATOR: { title: 'Tax Calculator', path: '/calculator', btnText: 'Calculate Tax' },
  COMPARE_REGIMES: { title: 'Regime Comparison', path: '/comparison', btnText: 'Compare Regimes' },
  OPEN_TAX_HEALTH: { title: 'Tax Health Score', path: '/tax-health-score', btnText: 'View Health Score' },
  OPEN_ERROR_DECODER: { title: 'Tax Error Decoder', path: '/error-decoder', btnText: 'Decode Portal Error' },
  CHECK_REFUND: { title: 'Refund Status Tracker', path: '/refund-tracker', btnText: 'Track Refund' },
};

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  actionCard?: {
    title: string;
    status: string;
    statusColor: 'emerald' | 'amber' | 'blue' | 'rose';
    actionText: string;
    path: string;
  };
}

export function FloatingAssistant() {
  const { toast } = useApp();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickActions = [
    {
      label: 'Find ITR Form',
      text: 'Which ITR form should I file for salaried income?',
      action: {
        title: 'ITR Form Finder',
        status: 'Recommended',
        statusColor: 'emerald' as const,
        actionText: actionRouteMap.OPEN_TAX_JOURNEY.btnText,
        path: actionRouteMap.OPEN_TAX_JOURNEY.path,
      },
    },
    {
      label: 'Review AIS Mismatch',
      text: 'How do I resolve the bank interest discrepancy in AIS?',
      action: {
        title: 'AIS Reconciliation',
        status: 'Action Required',
        statusColor: 'amber' as const,
        actionText: actionRouteMap.REVIEW_AIS.btnText,
        path: actionRouteMap.REVIEW_AIS.path,
      },
    },
    {
      label: 'Compare Regimes',
      text: 'Which tax regime saves me more money under AY 2026–27 rules?',
      action: {
        title: 'Tax Regime Comparison',
        status: 'Calculated',
        statusColor: 'blue' as const,
        actionText: actionRouteMap.COMPARE_REGIMES.btnText,
        path: actionRouteMap.COMPARE_REGIMES.path,
      },
    },
    {
      label: 'Decode Error Code',
      text: 'What does portal Error Code 104 mean?',
      action: {
        title: 'Tax Error Decoder',
        status: 'Diagnostics',
        statusColor: 'rose' as const,
        actionText: actionRouteMap.OPEN_ERROR_DECODER.btnText,
        path: actionRouteMap.OPEN_ERROR_DECODER.path,
      },
    },
  ];

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `Hello! 👋 I am TaxSaathi AI. I can guide you through ITR forms, AIS reconciliation, tax regime optimization, and portal error resolution.`,
      actionCard: {
        title: 'Tax Readiness Journey',
        status: 'AY 2026–27',
        statusColor: 'emerald',
        actionText: 'Start Tax Journey',
        path: '/workflow',
      },
    },
  ]);

  const handleAction = (text: string, actionDetail: Message['actionCard']) => {
    const userMsg: Message = { id: Date.now().toString(), sender: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: `I can help you with that! Here is the shortcut to ${actionDetail?.title || 'the tool'}.`,
        actionCard: actionDetail,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    }, 600);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const query = input.trim();
    const qLower = query.toLowerCase();

    const isGreeting = ['hi', 'hello', 'hey', 'good morning', 'good evening', 'namaste', 'greetings', 'help', 'start'].some(
      (g) => qLower === g || qLower.startsWith(g + ' ') || qLower.endsWith(' ' + g)
    );

    const matchedAction = isGreeting
      ? undefined
      : quickActions.find((qa) => {
          const labelLower = qa.label.toLowerCase();
          if (qLower.length <= 3) {
            return labelLower.split(' ').includes(qLower);
          }
          return qLower.includes(labelLower) || labelLower.includes(qLower);
        });

    const userMsg: Message = { id: Date.now().toString(), sender: 'user', text: query };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      if (isGreeting) {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            sender: 'assistant',
            text: `Hello! 👋 How can I help you navigate your taxes today? Ask me about ITR forms, tax regimes, AIS reconciliation, 80C deductions, or CA consultation!`,
            actionCard: {
              title: 'Tax Services Hub',
              status: 'Ready',
              statusColor: 'emerald',
              actionText: 'Explore All Tools',
              path: '/services',
            },
          },
        ]);
      } else if (matchedAction) {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            sender: 'assistant',
            text: `I've mapped your request "${query}" to our tax tools. Click below to proceed.`,
            actionCard: matchedAction.action,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            sender: 'assistant',
            text: `I understand you're asking about "${query}". You can access all our services through our central workspace.`,
            actionCard: {
              title: 'Tax Services Hub',
              status: 'Ready',
              statusColor: 'emerald',
              actionText: 'Open Services Hub',
              path: '/services',
            },
          },
        ]);
      }
    }, 600);
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 font-sans pointer-events-none">
      {/* Floating Panel */}
      {isOpen && (
        <Card className="w-[360px] max-w-[calc(100vw-2rem)] h-[500px] flex flex-col shadow-lift border border-slate-200 overflow-hidden animate-in pointer-events-auto bg-white rounded-2xl">
          {/* Header */}
          <div className="bg-slate-900 px-4 py-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <Sparkles size={16} />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 border border-slate-900" />
              </span>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">TaxSaathi AI</p>
                <h3 className="text-sm font-bold text-white leading-tight">Interactive Assistant</h3>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition"
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-5 shadow-soft border ${
                    msg.sender === 'user'
                      ? 'bg-slate-900 text-white border-slate-900 rounded-br-none'
                      : 'bg-white text-slate-800 border-slate-200 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>

                {/* Inline Action Card */}
                {msg.actionCard && (
                  <div className="mt-2.5 w-full max-w-[85%] rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm space-y-3 animate-in">
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="text-xs font-bold text-slate-800">{msg.actionCard.title}</h4>
                      <Badge color={msg.actionCard.statusColor}>{msg.actionCard.status}</Badge>
                    </div>
                    <Button
                      className="w-full text-[11px] py-1.5 flex items-center justify-center gap-1"
                      onClick={() => {
                        navigate(msg.actionCard!.path);
                        setIsOpen(false);
                        toast(`${msg.actionCard!.title} opened`, 'info');
                      }}
                    >
                      {msg.actionCard.actionText} <ArrowRight size={12} />
                    </Button>
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-slate-400 text-xs pl-1">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-slate-500 border border-slate-200">
                  <Bot size={12} />
                </span>
                <span>TaxSaathi is typing...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions List */}
          <div className="px-3 py-2 border-t border-slate-100 bg-white overflow-x-auto whitespace-nowrap scrollbar-none flex gap-1.5">
            {quickActions.map((qa) => (
              <button
                key={qa.label}
                onClick={() => handleAction(qa.text, qa.action)}
                className="inline-block rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] font-semibold text-slate-600 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 transition"
              >
                {qa.label}
              </button>
            ))}
          </div>

          {/* Input form */}
          <form onSubmit={handleSend} className="p-3 border-t border-slate-100 bg-white flex gap-2">
            <input
              type="text"
              placeholder="Ask a question or request an action..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="rounded-xl bg-emerald-600 text-white p-2 hover:bg-emerald-500 disabled:opacity-40 disabled:hover:bg-emerald-600 transition"
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </form>
        </Card>
      )}

      {/* Floating Pill Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="pointer-events-auto flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg transition hover:scale-105 active:scale-95 hover:bg-emerald-500 select-none border border-emerald-500/20"
        style={{ pointerEvents: 'auto' }}
      >
        <Sparkles size={14} />
        <span>Ask AI</span>
      </button>
    </div>
  );
}
