import { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, ChevronUp, Sparkles } from 'lucide-react';

const SUGGESTION_CHIPS = [
  'What tool should I use?',
  'Show me an example',
  'Explain this step',
  'Check my work',
];

const MOCK_RESPONSES = {
  'What tool should I use?':
    'For this step, you should use the Wire Stripper to remove the insulation from the cable ends before making connections. Make sure to strip approximately 10mm of insulation.',
  'Show me an example':
    'A correct connection should have the live wire (brown) connected to the switch terminal, and the switched live running to the lamp holder. The neutral (blue) goes directly to the lamp.',
  'Explain this step':
    'In this step, you need to connect the cables between the switch and the light fixture. First, identify the terminal points on both components, then draw a wire from the switch output terminal to the light fixture input terminal.',
  'Check my work':
    'Let me review your connections... Your power supply to MCB connection looks correct. Make sure to complete the connection from the MCB to the switch before proceeding.',
  default:
    "That's a good question! For the current task, focus on making sure each connection is secure and follows the circuit diagram. Remember: Live (brown) carries current to the device, Neutral (blue) completes the circuit, and Earth (green/yellow) is for safety.",
};

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      text: "Hello! I'm your AI instructor. I'll guide you through this electrical installation simulation. Feel free to ask me anything!",
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (text) => {
    const userMessage = text || input.trim();
    if (!userMessage) return;

    setMessages((prev) => [...prev, { id: Date.now(), role: 'user', text: userMessage }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = MOCK_RESPONSES[userMessage] || MOCK_RESPONSES.default;
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: 'assistant', text: response },
      ]);
      setIsTyping(false);
    }, 800 + Math.random() * 600);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 right-4 z-30 flex items-center gap-2 px-4 py-2.5 bg-electric-500 text-white rounded-full shadow-lg hover:bg-electric-600 transition-all duration-200 hover:shadow-xl group"
      >
        <Bot size={18} />
        <span className="text-sm font-medium">AI Instructor</span>
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-success-500 rounded-full border-2 border-white" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-20 right-4 z-30 w-80 max-h-[480px] bg-white rounded-2xl shadow-2xl border border-navy-100 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 gradient-electric text-white">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <Bot size={16} />
          </div>
          <div>
            <p className="text-sm font-semibold">AI Instructor</p>
            <p className="text-[10px] opacity-80">Online • Ready to help</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
          >
            <ChevronUp size={16} />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 min-h-[200px] max-h-[300px]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] px-3 py-2 rounded-xl text-xs leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-electric-500 text-white rounded-br-sm'
                  : 'bg-navy-50 text-navy-800 rounded-bl-sm'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-navy-50 px-3 py-2 rounded-xl rounded-bl-sm flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-navy-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-1.5 h-1.5 bg-navy-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-1.5 h-1.5 bg-navy-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion chips */}
      <div className="px-3 pb-2">
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {SUGGESTION_CHIPS.map((chip) => (
            <button
              key={chip}
              onClick={() => handleSend(chip)}
              className="flex-shrink-0 flex items-center gap-1 px-2.5 py-1 bg-electric-50 text-electric-600 text-[10px] font-medium rounded-full hover:bg-electric-100 transition-colors"
            >
              <Sparkles size={10} />
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="px-3 pb-3">
        <div className="flex items-center gap-2 p-1.5 bg-navy-50 rounded-xl border border-navy-200 focus-within:border-electric-500 focus-within:ring-1 focus-within:ring-electric-500/20">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a question..."
            className="flex-1 bg-transparent text-xs text-navy-900 placeholder:text-navy-400 focus:outline-none px-2"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim()}
            className="p-1.5 rounded-lg bg-electric-500 text-white hover:bg-electric-600 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <Send size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
