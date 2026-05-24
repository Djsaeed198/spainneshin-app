import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, RefreshCw, AlertTriangle } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'model';
  message: string;
}

export default function AIChatBot() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      message: 'سلام! من دستیار هوشمند اسپانیانشین هستم. از من در مورد قوانین اقامت، ثبت امپادرونامیینتو شهرداری، ویزای دیجیتال نومد، افتتاح حساب بانکی و بیمه درمانی در اسپانیا سوال کنید.'
    }
  ]);
  const [inputText, setInputText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const quickPrompts = [
    'ویزای دیجیتال نومد اسپانیا چیست؟',
    'چگونه ثبت شهرداری (Empadronamiento) بگیریم؟',
    'مراحل دریافت شماره NIE چگونه است؟',
    'کارهای درمانی و دریافت کارت TSI'
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = { role: 'user', message: textToSend };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: textToSend,
          history: messages
        })
      });

      const data = await response.json();
      if (data && data.success) {
        setMessages(prev => [...prev, { role: 'model', message: data.text }]);
      } else {
        setMessages(prev => [...prev, { role: 'model', message: 'متأسفانه با خطای پردازش هوش مصنوعی مواجه شدم. لطفا دوباره تلاش کنید.' }]);
      }
    } catch (e) {
      console.error(e);
      setMessages(prev => [...prev, { role: 'model', message: 'خطای شبکه در اتصال به سرور هوشمند پلتفرم.' }]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleClearChat = () => {
    setMessages([
      {
        role: 'model',
        message: 'گفتگو پاکسازی شد. مایلید درباره کدام مرحله از اقامت قانونی در شهرهای مختلف اسپانیا صحبت کنیم؟'
      }
    ]);
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-5 border border-slate-800 shadow-md flex flex-col h-[520px] relative overflow-hidden">
      {/* Decorative Spanish Flag line on top */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-red-500 via-yellow-400 to-red-500"></div>

      {/* Bot Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4 pt-1">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-550/20 border border-red-500/30 flex items-center justify-center text-red-400">
            <Sparkles className="w-5 h-5 text-red-400 animate-pulse" />
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1.5 justify-end">
              <span className="text-[9px] bg-red-650/40 text-red-200 border border-red-500/25 px-1.5 py-0.5 rounded-full font-bold">دستیار فعال</span>
              <h3 className="font-bold text-xs text-slate-100">حقوقیار اسپانیانشین (AI)</h3>
            </div>
            <p className="text-[10px] text-slate-400 font-medium">مبتنی بر هوش معتبر پورتال مهاجرتی</p>
          </div>
        </div>
        <button 
          onClick={handleClearChat}
          className="text-[10px] text-slate-400 hover:text-slate-200 px-2.5 py-1 bg-slate-900/40 rounded-lg border border-slate-800 transition-all active:scale-95 cursor-pointer"
        >
          پاک کردن گفتگو
        </button>
      </div>

      {/* Messages body */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4 flex flex-col scrollbar-thin scrollbar-thumb-slate-800">
        {messages.map((msg, idx) => {
          const isModel = msg.role === 'model';
          return (
            <div
              key={idx}
              className={`flex gap-3 max-w-[85%] ${
                isModel ? 'self-start' : 'self-end flex-row-reverse'
              }`}
            >
              <div className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs ${
                isModel ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-900'
              }`}>
                {isModel ? <Bot className="w-4 h-4 text-white" /> : <User className="w-4 h-4 text-slate-800" />}
              </div>
              <div className={`p-3.5 rounded-2xl text-[11px] leading-relaxed ${
                isModel 
                  ? 'bg-slate-850 text-slate-200 border border-slate-800 rounded-tr-sm' 
                  : 'bg-red-600 text-white rounded-tl-sm'
              }`}>
                <div className="whitespace-pre-wrap font-sans text-right">{msg.message}</div>
              </div>
            </div>
          );
        })}
        {loading && (
          <div className="flex gap-3 self-start max-w-[85%]">
            <div className="w-7 h-7 rounded-lg bg-red-650 text-white flex items-center justify-center">
              <Bot className="w-4 h-4 animate-spin" />
            </div>
            <div className="bg-slate-850 text-slate-350 border border-slate-800 p-3.5 rounded-2xl text-[11px] rounded-tr-sm flex items-center gap-2">
              <div className="flex gap-1 shrink-0">
                <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-bounce" />
              </div>
              <span className="text-right">دستیار در حال بررسی مرجع قوانین اسپانیا...</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Quick Prompts Chips */}
      {messages.length === 1 && (
        <div className="mb-4 text-right">
          <span className="text-[10px] text-slate-400 block mb-2 font-semibold">پیشنهادهای پرتکرار:</span>
          <div className="flex flex-wrap gap-2 justify-end">
            {quickPrompts.map((p, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(p)}
                className="text-[10px] bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-800 px-2.5 py-1.5 rounded-full text-right cursor-pointer hover:scale-101 active:scale-99 transition-all"
              >
                💡 {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputText);
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="سوال خود را به فارسی بنویسید (مثلا مالیات استارت‌آپ چیست؟)"
          disabled={loading}
          className="flex-1 bg-slate-900 border border-slate-800 focus:border-red-500 rounded-xl px-4 py-3 text-xs text-slate-100 focus:outline-none text-right"
        />
        <button
          type="submit"
          disabled={loading || !inputText.trim()}
          className="bg-red-650 hover:bg-red-600 text-white w-11 h-11 shrink-0 rounded-xl flex items-center justify-center active:scale-95 transition-all cursor-pointer disabled:opacity-50"
        >
          <Send className="w-4 h-4 -scale-x-100" />
        </button>
      </form>
    </div>
  );
}
