import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  MessageCircle,
  Minimize2,
  RotateCcw,
  Send,
  Square,
  Trash2,
  X,
} from 'lucide-react';
import { CONTACT_INFO, type ProjectCaseStudy } from '../data/portfolioData';
import { Luma3DOrb, type LumaMood } from './Luma3DOrb';
import { MarkdownMessage } from './MarkdownMessage';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface StudioCompanionProps {
  activeProject: ProjectCaseStudy | null;
}

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') || '';

const quickLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

const starterPrompts = [
  'Tell me about Manoj’s 7-day sprint',
  'Which package fits a local showroom?',
  'How can I contact Manoj directly?',
];

export function StudioCompanion({ activeProject }: StudioCompanionProps) {
  const shouldReduceMotion = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mood, setMood] = useState<LumaMood>('happy');
  const [burstTrigger, setBurstTrigger] = useState(0);
  const [bubble, setBubble] = useState<string | null>('Hi! Click me to chat with Luma.');

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingStatus, setStreamingStatus] = useState<'idle' | 'connecting' | 'streaming'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedInput, setLastFailedInput] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setBubble(null), 4600);
    return () => clearTimeout(t);
  }, []);

  // Scroll to bottom as streamed tokens arrive
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isStreaming, errorMsg]);

  // React when a project modal is opened
  useEffect(() => {
    if (!activeProject) return;
    setMood('excited');
    setBurstTrigger((k) => k + 1);
    setBubble(`${activeProject.title} • ${activeProject.speedScore}/100 speed`);
    const t = setTimeout(() => {
      setBubble(null);
      setMood('happy');
    }, 3600);
    return () => clearTimeout(t);
  }, [activeProject]);

  const handleOpenToggle = () => {
    setBurstTrigger((k) => k + 1);
    setMood('excited');
    setBubble(null);
    setIsOpen((prev) => !prev);
  };

  const handleStopStream = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsStreaming(false);
    setStreamingStatus('idle');
    setMood('idle');
  };

  const handleClearChat = () => {
    if (isStreaming) handleStopStream();
    setMessages([]);
    setErrorMsg(null);
    setLastFailedInput(null);
    setMood('happy');
  };

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isStreaming) return;

    setErrorMsg(null);
    setLastFailedInput(null);

    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
    };

    const nextHistory = [...messages, userMessage];
    const assistantId = `a-${Date.now() + 1}`;

    setMessages([...nextHistory, { id: assistantId, role: 'assistant', content: '' }]);
    setInput('');
    setIsStreaming(true);
    setStreamingStatus('connecting');
    setMood('curious');

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, content: m.content })),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let serverError = `Request failed with status ${response.status}.`;
        try {
          const errJson = await response.json();
          if (errJson?.error) serverError = errJson.error;
        } catch {
          // keep default status message
        }
        throw new Error(serverError);
      }

      if (!response.body) {
        throw new Error('Streaming response body is unavailable.');
      }

      setStreamingStatus('streaming');
      setMood('happy');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith('data:')) continue;
          const jsonStr = trimmed.slice(5).trim();
          if (!jsonStr) continue;

          const evt = JSON.parse(jsonStr) as {
            type: 'delta' | 'done' | 'error';
            text?: string;
            message?: string;
          };

          if (evt.type === 'delta' && typeof evt.text === 'string') {
            accumulated += evt.text;
            setMessages((prev) =>
              prev.map((m) => (m.id === assistantId ? { ...m, content: accumulated } : m))
            );
          } else if (evt.type === 'error') {
            throw new Error(evt.message || 'Streaming error from AI server.');
          }
        }
      }

      if (!accumulated.trim()) {
        throw new Error('The AI server returned an empty response.');
      }

      setBurstTrigger((k) => k + 1);
      setMood('happy');
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') {
        setMessages((prev) =>
          prev.filter((m) => !(m.id === assistantId && m.content.trim() === ''))
        );
      } else {
        const message =
          err instanceof Error
            ? err.message
            : 'Unable to reach the AI backend. Ensure the backend server is running.';
        setMessages((prev) => prev.filter((m) => m.id !== assistantId));
        setErrorMsg(message);
        setLastFailedInput(text);
        setMood('sleepy');
      }
    } finally {
      abortRef.current = null;
      setIsStreaming(false);
      setStreamingStatus('idle');
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {/* Full Luxury AI Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            aria-label="Luma 3D AI Studio Companion Chat"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-[76vh] max-h-[680px] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-black/[0.1] bg-white/95 shadow-[0_30px_80px_-20px_rgba(18,18,17,0.32)] backdrop-blur-xl sm:w-[440px] md:w-[480px]"
          >
            {/* Header with Live 3D Luma Avatar */}
            <div className="flex items-center justify-between border-b border-black/[0.08] bg-[#F3EFE6]/90 px-4 py-2.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-black/[0.08] bg-[#FBF9F5]">
                  <Luma3DOrb
                    size={42}
                    mood={mood}
                    burstTrigger={burstTrigger}
                    interactive={false}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-serif text-lg font-semibold text-[#121211]">
                      Luma
                    </span>
                    <span className="rounded-full border border-[#1E5E44]/20 bg-[#1E5E44]/10 px-2 py-0.5 font-mono text-[9px] font-medium text-[#1E5E44]">
                      Gemini Live
                    </span>
                  </div>
                  <div className="font-mono text-[10px] text-[#6E6B64]">
                    {streamingStatus === 'connecting'
                      ? 'Connecting to Gemini...'
                      : streamingStatus === 'streaming'
                        ? 'Streaming response...'
                        : 'Manoj S M • Studio AI'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearChat}
                    title="Clear conversation"
                    aria-label="Clear conversation"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#6E6B64] transition-colors hover:text-[#121211]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Minimize chat (keeps conversation)"
                  aria-label="Minimize chat"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#6E6B64] transition-colors hover:text-[#121211]"
                >
                  <Minimize2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#3A3936] transition-colors hover:bg-[#FBF9F5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Quick Navigation & Direct WhatsApp */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] bg-white px-4 py-2">
              <div className="flex flex-wrap gap-1.5">
                {quickLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="rounded-full border border-black/[0.08] bg-[#FBF9F5] px-2.5 py-1 font-mono text-[10px] font-medium text-[#121211] transition-colors hover:border-[#8C6D46]/40 hover:bg-[#F3EFE6]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[10px] font-medium text-[#1E5E44] hover:underline"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            {/* Conversation History */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3.5 overflow-y-auto bg-[#FBF9F5] p-4 sm:p-5"
            >
              {messages.length === 0 && (
                <div className="rounded-2xl border border-black/[0.07] bg-white p-5">
                  <div className="font-serif text-xl font-semibold text-[#121211]">
                    Welcome to Manoj S M’s Studio
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#3A3936]">
                    Ask anything about the 7-day build sprint, case studies, pricing,
                    availability, or web design &amp; engineering.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {starterPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => sendMessage(prompt)}
                        className="rounded-full border border-black/[0.09] bg-[#FBF9F5] px-3 py-1.5 font-mono text-[10px] text-[#121211] transition-colors hover:border-[#8C6D46]/50 hover:bg-[#F3EFE6]"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                const isEmptyAssistant = !isUser && msg.content.length === 0;
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-4 py-3 ${
                        isUser
                          ? 'bg-[#121211] text-[13px] leading-relaxed text-white'
                          : 'border border-black/[0.08] bg-white text-[#3A3936] shadow-2xs'
                      }`}
                    >
                      {isEmptyAssistant ? (
                        <div className="flex items-center gap-1.5 py-1">
                          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8C6D46]" />
                          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8C6D46] [animation-delay:120ms]" />
                          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8C6D46] [animation-delay:240ms]" />
                        </div>
                      ) : isUser ? (
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      ) : (
                        <MarkdownMessage content={msg.content} />
                      )}
                    </div>
                  </div>
                );
              })}

              {errorMsg && (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-900">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                    <div className="flex-1">
                      <div className="font-semibold">AI Request Failed</div>
                      <p className="mt-0.5 leading-relaxed text-red-800">{errorMsg}</p>
                      {lastFailedInput && (
                        <button
                          type="button"
                          onClick={() => sendMessage(lastFailedInput)}
                          className="mt-2 inline-flex items-center gap-1 rounded-full border border-red-300 bg-white px-3 py-1 font-mono text-[10px] font-semibold text-red-800 hover:bg-red-100"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>Retry</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="border-t border-black/[0.08] bg-white p-3.5"
            >
              <div className="flex items-end gap-2">
                <textarea
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage(input);
                    }
                  }}
                  placeholder="Ask anything... (Enter to send)"
                  disabled={isStreaming}
                  className="max-h-28 flex-1 resize-none rounded-2xl border border-black/[0.1] bg-[#FBF9F5] px-4 py-2.5 text-xs text-[#121211] placeholder:text-[#6E6B64] focus:border-[#8C6D46] focus:outline-none disabled:opacity-60"
                />

                {isStreaming ? (
                  <button
                    type="button"
                    onClick={handleStopStream}
                    aria-label="Stop generating"
                    title="Stop generating"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-600 text-white transition-colors hover:bg-red-700"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    aria-label="Send message"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#121211] text-white transition-colors hover:bg-[#2A2927] disabled:opacity-40"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                )}
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Hover Tooltip / Speech Bubble */}
      <AnimatePresence>
        {(bubble || (isHovered && !isOpen)) && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none rounded-full border border-black/[0.08] bg-white/95 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#121211] shadow-md backdrop-blur-md"
          >
            {bubble ?? (
              <span className="inline-flex items-center gap-1.5">
                <MessageCircle className="h-3 w-3 text-[#1E5E44]" />
                Chat with Luma (3D AI)
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pure-White 3D Three.js Spherical Companion Button */}
      <motion.button
        type="button"
        onClick={handleOpenToggle}
        onMouseEnter={() => {
          setIsHovered(true);
          if (!isStreaming) setMood('curious');
        }}
        onMouseLeave={() => {
          setIsHovered(false);
          if (!isStreaming) setMood('happy');
        }}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
        aria-label={isOpen ? 'Minimize Luma 3D AI companion' : 'Open Luma 3D AI companion'}
        className="relative flex h-[92px] w-[92px] items-center justify-center rounded-full focus:outline-none"
      >
        <div className="pointer-events-none absolute inset-2 rounded-full bg-white/75 blur-xl" />
        <Luma3DOrb
          size={92}
          mood={mood}
          isHovered={isHovered}
          burstTrigger={burstTrigger}
          interactive={true}
        />
        <span className="absolute right-2.5 bottom-2.5 flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1E5E44] opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-white bg-[#1E5E44]" />
        </span>
      </motion.button>
    </div>
  );
}
