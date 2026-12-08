import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, Send, Sparkles, X, ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface ChatMessage {
  id: string;
  sender: 'pet' | 'user';
  text: string;
  actionLabel?: string;
  actionHref?: string;
  external?: boolean;
}

const quickPrompts = [
  '7-Day Process',
  'Pricing',
  'Availability',
  'WhatsApp & Email',
];

function getCompanionReply(query: string): Omit<ChatMessage, 'id' | 'sender'> {
  const q = query.toLowerCase();

  if (q.includes('price') || q.includes('cost') || q.includes('package') || q.includes('pricing')) {
    return {
      text: 'Manoj offers 3 transparent fixed-scope packages: Starter Landing Page ($390, 4 days), 7-Day Business Website ($790, Most Popular), and Complete Brand & Catalog Site ($1,290). Zero hidden retainers.',
      actionLabel: 'View Pricing',
      actionHref: '#pricing',
    };
  }

  if (q.includes('availab') || q.includes('time') || q.includes('when') || q.includes('hour') || q.includes('sunday')) {
    return {
      text: `Manoj is available ${CONTACT_INFO.availability}. Feel free to message anytime on WhatsApp and he will reply promptly.`,
      actionLabel: `WhatsApp ${CONTACT_INFO.whatsapp}`,
      actionHref: CONTACT_INFO.whatsappUrl,
      external: true,
    };
  }

  if (q.includes('process') || q.includes('day') || q.includes('sprint') || q.includes('how')) {
    return {
      text: 'Every build follows a 3-phase sprint: Day 1–2 Strategy & Wireframe, Day 3–5 Design & Full Build, and Day 6–7 Speed QA & Live Domain Launch.',
      actionLabel: 'See 7-Day Sprint',
      actionHref: '#process',
    };
  }

  if (q.includes('demo') || q.includes('work') || q.includes('project') || q.includes('showroom') || q.includes('clinic')) {
    return {
      text: 'Explore 4 interactive case studies—Aurum & Craft Jewellers, Veloce Optical, Apex Granite, and Lumina Dental & ENT Clinic—with live Desktop & Mobile previews.',
      actionLabel: 'Explore Work',
      actionHref: '#work',
    };
  }

  if (q.includes('whatsapp') || q.includes('contact') || q.includes('email') || q.includes('call') || q.includes('phone') || q.includes('book')) {
    return {
      text: `You can reach Manoj directly on WhatsApp at ${CONTACT_INFO.whatsapp} or via email at ${CONTACT_INFO.email}.`,
      actionLabel: `Chat on WhatsApp`,
      actionHref: CONTACT_INFO.whatsappUrl,
      external: true,
    };
  }

  return {
    text: `I'm Vesper, Manoj S M's studio companion. Ask me about the 7-day build sprint, pricing ($390–$1,290), live demos, or book directly on WhatsApp (${CONTACT_INFO.whatsapp}).`,
    actionLabel: 'Book on WhatsApp',
    actionHref: CONTACT_INFO.whatsappUrl,
    external: true,
  };
}

export function StudioCompanion() {
  const shouldReduceMotion = useReducedMotion();
  const petRef = useRef<HTMLDivElement>(null);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [moodIndex, setMoodIndex] = useState(0);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'pet',
      text: `Hi! I'm Vesper, Manoj's studio companion. Ask me about 7-day websites, pricing, or availability (${CONTACT_INFO.availability}).`,
    },
  ]);

  const moods = ['Focused • 99/100 Speed', 'Ready for 7-Day Build', 'Online • Ask Me Anything'];

  // Subtle eye tracking toward mouse cursor
  useEffect(() => {
    if (shouldReduceMotion) return;
    const onMove = (e: MouseEvent) => {
      if (!petRef.current) return;
      const rect = petRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(3.2, Math.hypot(dx, dy) / 65);
      setEyeOffset({
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
      });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [shouldReduceMotion]);

  // Natural periodic blink
  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 140);
    }, 4200);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };
    const reply = getCompanionReply(trimmed);
    const petMsg: ChatMessage = {
      id: `p-${Date.now() + 1}`,
      sender: 'pet',
      ...reply,
    };
    setMessages((prev) => [...prev, userMsg, petMsg]);
    setInput('');
  };

  const handlePetClick = () => {
    setMoodIndex((prev) => (prev + 1) % moods.length);
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {/* Expandable Concierge Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-3xl border border-black/[0.1] bg-white shadow-[0_24px_60px_-18px_rgba(18,18,17,0.28)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/[0.07] bg-[#F3EFE6] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#121211] text-[#EAE3D5]">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <div>
                  <div className="text-xs font-bold text-[#121211]">
                    Vesper • Studio Companion
                  </div>
                  <div className="font-mono text-[10px] text-[#1E5E44]">
                    {moods[moodIndex]}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close companion chat"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#3A3936] hover:bg-[#FBF9F5]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Messages */}
            <div className="max-h-64 space-y-2.5 overflow-y-auto bg-[#FBF9F5] p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#121211] text-white'
                        : 'border border-black/[0.07] bg-white text-[#3A3936]'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.actionLabel && msg.actionHref && (
                    <a
                      href={msg.actionHref}
                      target={msg.external ? '_blank' : undefined}
                      rel={msg.external ? 'noopener noreferrer' : undefined}
                      onClick={() => {
                        if (!msg.external) setIsOpen(false);
                      }}
                      className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-[#8C6D46]/30 bg-white px-3 py-1 font-mono text-[10px] font-medium text-[#121211] hover:bg-[#F3EFE6]"
                    >
                      <span>{msg.actionLabel}</span>
                      <ArrowUpRight className="h-3 w-3 text-[#8C6D46]" />
                    </a>
                  )}
                </div>
              ))}
            </div>

            {/* Quick Prompt Chips */}
            <div className="flex flex-wrap gap-1.5 border-t border-black/[0.06] bg-white px-3.5 pt-2.5">
              {quickPrompts.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendQuery(chip)}
                  className="rounded-full border border-black/[0.08] bg-[#FBF9F5] px-2.5 py-1 font-mono text-[10px] text-[#3A3936] transition-colors hover:border-[#8C6D46]/40 hover:bg-[#F3EFE6]"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuery(input);
              }}
              className="flex items-center gap-2 bg-white p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about 7-day builds, pricing..."
                className="flex-1 rounded-full border border-black/[0.1] bg-[#FBF9F5] px-3.5 py-2 text-xs text-[#121211] placeholder:text-[#6E6B64] focus:border-[#8C6D46] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message to companion"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#121211] text-white transition-colors hover:bg-[#2A2927]"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Architectural Pet Trigger */}
      <motion.div
        ref={petRef}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.05, y: -2 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
        className="flex items-center gap-2.5"
      >
        {!isOpen && (
          <button
            type="button"
            onClick={handlePetClick}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-black/[0.09] bg-white/95 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#121211] shadow-md backdrop-blur-md transition-colors hover:border-[#8C6D46]/40"
          >
            <MessageCircle className="h-3 w-3 text-[#1E5E44]" />
            <span>Ask Vesper</span>
          </button>
        )}

        <button
          type="button"
          onClick={handlePetClick}
          aria-label={isOpen ? 'Minimize studio companion' : 'Open studio companion'}
          className="group relative flex h-16 w-16 items-center justify-center rounded-full border border-[#8C6D46]/35 bg-[#121211] shadow-[0_14px_34px_-10px_rgba(18,18,17,0.45)] transition-shadow hover:shadow-[0_18px_42px_-10px_rgba(140,109,70,0.45)]"
        >
          {/* Ambient Halo */}
          <span className="pointer-events-none absolute inset-0 rounded-full border border-[#EAE3D5]/20 group-hover:scale-110 transition-transform duration-300" />

          {/* Architectural Owl / Lynx Companion SVG */}
          <svg
            viewBox="0 0 64 64"
            className="h-11 w-11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ear Tufts */}
            <path
              d="M16 22L12 10L24 17"
              fill="#2A2927"
              stroke="#8C6D46"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M48 22L52 10L40 17"
              fill="#2A2927"
              stroke="#8C6D46"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* Head & Body */}
            <ellipse
              cx="32"
              cy="34"
              rx="19"
              ry="18"
              fill="#1C1B19"
              stroke="#EAE3D5"
              strokeOpacity="0.35"
              strokeWidth="1.4"
            />

            {/* Facial Mask */}
            <path
              d="M17 30C17 24 23 21 32 21C41 21 47 24 47 30C47 37 40 41 32 41C24 41 17 37 17 30Z"
              fill="#121211"
              stroke="#8C6D46"
              strokeOpacity="0.45"
              strokeWidth="1"
            />

            {/* Left Eye */}
            <circle cx="24" cy="30" r="4.8" fill="#FBF9F5" />
            {isBlinking ? (
              <line x1="19.5" y1="30" x2="28.5" y2="30" stroke="#121211" strokeWidth="2" />
            ) : (
              <circle
                cx={24 + eyeOffset.x}
                cy={30 + eyeOffset.y}
                r="2.3"
                fill="#1E5E44"
              />
            )}

            {/* Right Eye */}
            <circle cx="40" cy="30" r="4.8" fill="#FBF9F5" />
            {isBlinking ? (
              <line x1="35.5" y1="30" x2="44.5" y2="30" stroke="#121211" strokeWidth="2" />
            ) : (
              <circle
                cx={40 + eyeOffset.x}
                cy={30 + eyeOffset.y}
                r="2.3"
                fill="#1E5E44"
              />
            )}

            {/* Champagne Beak / Crest */}
            <path d="M30 34L32 37.5L34 34H30Z" fill="#8C6D46" />
          </svg>

          {/* Live Emerald Dot */}
          <span className="absolute top-0.5 right-0.5 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-[#121211] bg-emerald-400" />
          </span>
        </button>
      </motion.div>
    </div>
  );
}
