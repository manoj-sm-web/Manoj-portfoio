import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  KeyRound,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { CONTACT_INFO, type ProjectCaseStudy } from '../data/portfolioData';

type PetMood = 'idle' | 'curious' | 'happy' | 'excited' | 'sleepy' | 'surprised';

interface ChatMessage {
  id: string;
  sender: 'pet' | 'user';
  text: string;
  actionLabel?: string;
  actionHref?: string;
  external?: boolean;
  viaAi?: boolean;
}

interface StudioCompanionProps {
  activeProject: ProjectCaseStudy | null;
}

const quickLinks = [
  { label: 'Projects', href: '#work' },
  { label: 'About', href: '#philosophy' },
  { label: 'Services', href: '#capabilities' },
  { label: 'Contact', href: '#contact' },
];

const quickPrompts = ['7-Day Sprint', 'Pricing', 'Availability', 'WhatsApp'];

const SYSTEM_CONTEXT = `You are Luma, the playful, refined spherical AI studio companion on Manoj S M's luxury web design & development portfolio.
Facts about Manoj S M:
- Role: Web Designer & Full-Stack Developer specializing in 7-day concept-to-launch business websites.
- Packages: Starter Landing Page ($390, 4-day delivery), 7-Day Business Website ($790, Most Popular, up to 5 pages), Complete Brand & Catalog Site ($1,290, up to 10 pages). Zero agency bloat or retainers.
- Case Studies: 01. Aurum & Craft Jewellers, 02. Veloce Optical & Eye Care, 03. Apex Granite & Interiors, 04. Lumina Dental & ENT Clinic.
- Contact: WhatsApp 6360550871, Email manojsmalavalli@gmail.com.
- Availability: Mon–Sat after 9:00 PM, Sunday Full-Time.
Keep replies concise (2-3 sentences), warm, and helpful.`;

function getLocalConciergeReply(query: string): Omit<ChatMessage, 'id' | 'sender'> {
  const q = query.toLowerCase();

  if (q.includes('price') || q.includes('cost') || q.includes('package') || q.includes('pricing')) {
    return {
      text: 'Manoj offers 3 fixed-scope packages: Starter Landing Page ($390), 7-Day Business Website ($790, Most Popular), and Complete Brand & Catalog Site ($1,290). Zero retainers.',
      actionLabel: 'View Pricing',
      actionHref: '#pricing',
    };
  }

  if (q.includes('availab') || q.includes('time') || q.includes('when') || q.includes('sunday')) {
    return {
      text: `Manoj is available ${CONTACT_INFO.availability}. Message him anytime on WhatsApp and he will respond promptly.`,
      actionLabel: `WhatsApp ${CONTACT_INFO.whatsapp}`,
      actionHref: CONTACT_INFO.whatsappUrl,
      external: true,
    };
  }

  if (q.includes('sprint') || q.includes('process') || q.includes('day') || q.includes('how')) {
    return {
      text: 'Every build runs in a 3-phase sprint: Day 1–2 Strategy & Wireframe, Day 3–5 Design & Full Build, and Day 6–7 Speed QA & Live Domain Launch.',
      actionLabel: 'See 7-Day Sprint',
      actionHref: '#process',
    };
  }

  if (q.includes('whatsapp') || q.includes('contact') || q.includes('email') || q.includes('book')) {
    return {
      text: `Reach Manoj directly on WhatsApp at ${CONTACT_INFO.whatsapp} or email ${CONTACT_INFO.email}.`,
      actionLabel: 'Chat on WhatsApp',
      actionHref: CONTACT_INFO.whatsappUrl,
      external: true,
    };
  }

  return {
    text: `I'm Luma! Ask me about Manoj's 7-day sprint, pricing ($390–$1,290), case studies, or reach him directly on WhatsApp (${CONTACT_INFO.whatsapp}).`,
    actionLabel: 'Explore Work',
    actionHref: '#work',
  };
}

export function StudioCompanion({ activeProject }: StudioCompanionProps) {
  const shouldReduceMotion = useReducedMotion();
  const orbRef = useRef<HTMLDivElement>(null);

  const [mood, setMood] = useState<PetMood>('happy');
  const [isBlinking, setIsBlinking] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [bubble, setBubble] = useState<string | null>('Welcome! Tap me to explore.');
  const [burstKey, setBurstKey] = useState(0);
  const [squash, setSquash] = useState(false);

  const [look, setLook] = useState({ x: 0, y: 0, tiltX: 0, tiltY: 0, shineX: 32, shineY: 26 });

  const [showKeyInput, setShowKeyInput] = useState(false);
  const [sessionApiKey, setSessionApiKey] = useState<string>(() => {
    try {
      return sessionStorage.getItem('luma_gemini_key') || '';
    } catch {
      return '';
    }
  });
  const [keyDraft, setKeyDraft] = useState(sessionApiKey);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'pet',
      text: `Hi! I'm Luma, Manoj S M's studio companion. Explore his 7-day websites, check pricing, or message him directly on WhatsApp (${CONTACT_INFO.whatsapp}).`,
    },
  ]);

  // Pause animations when tab is hidden
  useEffect(() => {
    const onVis = () => setIsPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Dismiss initial welcome bubble gently
  useEffect(() => {
    const t = setTimeout(() => setBubble(null), 4800);
    return () => clearTimeout(t);
  }, []);

  // Natural blinking & occasional idle personality
  useEffect(() => {
    if (shouldReduceMotion || !isPageVisible) return;

    const blinkTimer = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 140);
    }, 3900);

    const idleTimer = setInterval(() => {
      if (!isHovered && !isOpen) {
        const idlePool: PetMood[] = ['idle', 'curious', 'happy', 'sleepy'];
        const next = idlePool[Math.floor(Math.random() * idlePool.length)];
        setMood(next);
      }
    }, 9500);

    return () => {
      clearInterval(blinkTimer);
      clearInterval(idleTimer);
    };
  }, [shouldReduceMotion, isPageVisible, isHovered, isOpen]);

  // React to mouse cursor (eye tracking + 3D spherical tilt + specular highlight)
  useEffect(() => {
    if (shouldReduceMotion || !isPageVisible) return;

    let frameId = 0;
    const onMove = (e: MouseEvent) => {
      if (frameId) return;
      frameId = requestAnimationFrame(() => {
        frameId = 0;
        if (!orbRef.current) return;
        const rect = orbRef.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx);
        const strength = Math.min(1, dist / 280);

        setLook({
          x: Math.cos(angle) * 3.4 * strength,
          y: Math.sin(angle) * 3.2 * strength,
          tiltY: Math.cos(angle) * 14 * strength,
          tiltX: -Math.sin(angle) * 14 * strength,
          shineX: 32 + Math.cos(angle) * 10 * strength,
          shineY: 26 + Math.sin(angle) * 10 * strength,
        });

        if (dist < 170 && !isOpen && mood === 'sleepy') {
          setMood('curious');
        }
      });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [shouldReduceMotion, isPageVisible, isOpen, mood]);

  // React when a project case study modal is opened
  useEffect(() => {
    if (!activeProject) return;
    setMood('excited');
    setBurstKey((k) => k + 1);
    setBubble(`${activeProject.title} — ${activeProject.speedScore}/100 speed!`);
    const t = setTimeout(() => {
      setBubble(null);
      setMood('happy');
    }, 3600);
    return () => clearTimeout(t);
  }, [activeProject]);

  // Subtle scroll reaction
  useEffect(() => {
    let lastBucket = -1;
    const onScroll = () => {
      const bucket = Math.floor(window.scrollY / 900);
      if (bucket !== lastBucket && bucket > 0) {
        lastBucket = bucket;
        if (!isOpen) setMood('curious');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isOpen]);

  const triggerBounce = (nextMood: PetMood = 'excited') => {
    setMood(nextMood);
    setBurstKey((k) => k + 1);
    setSquash(true);
    setTimeout(() => setSquash(false), 320);
  };

  const handlePetTap = () => {
    triggerBounce('excited');
    setBubble(null);
    setIsOpen((prev) => !prev);
  };

  const saveSessionKey = () => {
    const cleaned = keyDraft.trim();
    setSessionApiKey(cleaned);
    try {
      if (cleaned) sessionStorage.setItem('luma_gemini_key', cleaned);
      else sessionStorage.removeItem('luma_gemini_key');
    } catch {
      // ignore storage errors
    }
    setShowKeyInput(false);
    triggerBounce('happy');
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoadingAi) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setMood('curious');

    if (sessionApiKey) {
      setIsLoadingAi(true);
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
            sessionApiKey
          )}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  role: 'user',
                  parts: [{ text: `${SYSTEM_CONTEXT}\n\nVisitor question: ${trimmed}` }],
                },
              ],
            }),
          }
        );
        if (res.ok) {
          const data = await res.json();
          const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (aiText) {
            setMessages((prev) => [
              ...prev,
              {
                id: `p-${Date.now()}`,
                sender: 'pet',
                text: aiText.trim(),
                viaAi: true,
              },
            ]);
            setMood('happy');
            setIsLoadingAi(false);
            return;
          }
        }
      } catch {
        // Fallback to local concierge if offline or invalid key
      }
      setIsLoadingAi(false);
    }

    const localReply = getLocalConciergeReply(trimmed);
    setMessages((prev) => [
      ...prev,
      {
        id: `p-${Date.now()}`,
        sender: 'pet',
        ...localReply,
      },
    ]);
    setMood('happy');
  };

  const eyeHeight =
    isBlinking || mood === 'sleepy'
      ? 2
      : mood === 'happy'
        ? 6
        : mood === 'surprised' || mood === 'excited'
          ? 12
          : 10;

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {/* Glassmorphic Mini Companion Interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-3xl border border-black/[0.1] bg-white/90 shadow-[0_28px_70px_-20px_rgba(18,18,17,0.28)] backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/[0.07] bg-[#F3EFE6]/90 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#121211] text-[#EAE3D5]">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <div>
                  <div className="text-xs font-bold text-[#121211]">
                    Luma • Studio Companion
                  </div>
                  <div className="font-mono text-[10px] text-[#1E5E44]">
                    {sessionApiKey ? 'Gemini AI Connected' : 'Interactive Studio Guide'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowKeyInput((v) => !v)}
                  title="Connect Gemini API Key (session only)"
                  aria-label="Connect Gemini API Key"
                  className={`flex h-7 w-7 items-center justify-center rounded-full border transition-colors ${
                    sessionApiKey
                      ? 'border-[#1E5E44]/30 bg-[#1E5E44]/10 text-[#1E5E44]'
                      : 'border-black/[0.08] bg-white text-[#6E6B64] hover:text-[#121211]'
                  }`}
                >
                  <KeyRound className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Minimize companion"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#3A3936] hover:bg-[#FBF9F5]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Optional Session-Only Gemini Key Panel (never persisted to repo) */}
            {showKeyInput && (
              <div className="border-b border-black/[0.07] bg-[#FBF9F5] p-3">
                <p className="mb-2 text-[11px] leading-snug text-[#6E6B64]">
                  Optional: paste a Gemini API key for live AI answers (stored in your
                  browser session only, never in code).
                </p>
                <div className="flex gap-1.5">
                  <input
                    type="password"
                    value={keyDraft}
                    onChange={(e) => setKeyDraft(e.target.value)}
                    placeholder="Paste Gemini API key..."
                    className="flex-1 rounded-full border border-black/[0.1] bg-white px-3 py-1.5 text-xs text-[#121211] focus:border-[#8C6D46] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={saveSessionKey}
                    className="rounded-full bg-[#121211] px-3 py-1.5 font-mono text-[10px] font-semibold text-white"
                  >
                    Save
                  </button>
                </div>
              </div>
            )}

            {/* Quick Portfolio Navigation & Expression Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] bg-white/70 px-4 py-2.5">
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
              <div className="flex gap-1">
                {(['happy', 'curious', 'excited', 'sleepy'] as PetMood[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => triggerBounce(m)}
                    title={`Mood: ${m}`}
                    className={`rounded-full px-2 py-0.5 font-mono text-[9px] capitalize transition-colors ${
                      mood === m
                        ? 'bg-[#121211] text-white'
                        : 'bg-[#F3EFE6] text-[#6E6B64] hover:text-[#121211]'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Messages */}
            <div className="max-h-56 space-y-2.5 overflow-y-auto bg-[#FBF9F5]/80 p-4">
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
              {isLoadingAi && (
                <div className="font-mono text-[10px] text-[#6E6B64]">
                  Luma is thinking...
                </div>
              )}
            </div>

            {/* Quick Prompts */}
            <div className="flex flex-wrap gap-1.5 border-t border-black/[0.06] bg-white px-3.5 pt-2.5">
              {quickPrompts.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendMessage(chip)}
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
                sendMessage(input);
              }}
              className="flex items-center gap-2 bg-white p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Luma about Manoj's work..."
                className="flex-1 rounded-full border border-black/[0.1] bg-[#FBF9F5] px-3.5 py-2 text-xs text-[#121211] placeholder:text-[#6E6B64] focus:border-[#8C6D46] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#121211] text-white transition-colors hover:bg-[#2A2927]"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tasteful Speech Bubble / Hover Tooltip */}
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
                Meet Luma • Click or drag
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D-Lit Spherical Pearl Companion (Draggable + Interactive) */}
      <motion.div
        ref={orbRef}
        drag={!shouldReduceMotion}
        dragConstraints={{ left: -240, right: 0, top: -240, bottom: 0 }}
        dragElastic={0.18}
        onMouseEnter={() => {
          setIsHovered(true);
          if (mood === 'idle' || mood === 'sleepy') setMood('curious');
        }}
        onMouseLeave={() => setIsHovered(false)}
        animate={
          shouldReduceMotion || !isPageVisible
            ? undefined
            : {
                y: [0, -7, 0],
                scaleX: squash ? 1.16 : 1,
                scaleY: squash ? 0.86 : [1, 1.025, 1],
              }
        }
        transition={{
          y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
          scaleY: squash
            ? { duration: 0.18 }
            : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
          scaleX: { duration: 0.18 },
        }}
        className="relative cursor-grab active:cursor-grabbing"
      >
        {/* Particle Burst on Click / Project Open */}
        <AnimatePresence>
          {burstKey > 0 && !shouldReduceMotion && (
            <motion.div
              key={burstKey}
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.65 }}
              className="pointer-events-none absolute inset-0"
            >
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <motion.span
                  key={deg}
                  initial={{ x: 0, y: 0, scale: 1 }}
                  animate={{
                    x: Math.cos((deg * Math.PI) / 180) * 44,
                    y: Math.sin((deg * Math.PI) / 180) * 44,
                    scale: 0,
                  }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  className="absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8C6D46]"
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Soft Ambient Ground Shadow */}
        <div className="pointer-events-none absolute -bottom-2.5 left-1/2 h-3 w-14 -translate-x-1/2 rounded-full bg-[#121211]/15 blur-md" />

        {/* Interactive Aura */}
        <div
          className={`pointer-events-none absolute -inset-2 rounded-full transition-opacity duration-500 blur-md ${
            mood === 'excited' || isHovered
              ? 'bg-[#8C6D46]/25 opacity-100'
              : 'bg-[#EAE3D5]/40 opacity-50'
          }`}
        />

        {/* Spherical Pearl Orb Button */}
        <button
          type="button"
          onClick={handlePetTap}
          aria-label={isOpen ? 'Close Luma companion' : 'Open Luma AI companion'}
          style={{
            transform: `perspective(500px) rotateX(${look.tiltX}deg) rotateY(${look.tiltY}deg)`,
            background: `
              radial-gradient(circle at ${look.shineX}% ${look.shineY}%, rgba(255,255,255,0.98) 0%, rgba(246,243,237,0.95) 28%, rgba(224,218,207,0.96) 68%, rgba(180,170,154,0.95) 100%)
            `,
          }}
          className="relative flex h-[76px] w-[76px] items-center justify-center rounded-full border border-white/80 shadow-[inset_-8px_-10px_18px_rgba(18,18,17,0.14),inset_6px_6px_14px_rgba(255,255,255,0.95),0_18px_36px_-14px_rgba(18,18,17,0.32)] transition-transform duration-150 focus:outline-none sm:h-[84px] sm:w-[84px]"
        >
          {/* Subtle Iridescent Inner Rim */}
          <span
            className="pointer-events-none absolute inset-1 rounded-full opacity-45"
            style={{
              background:
                'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, transparent 45%, rgba(140,109,70,0.18) 100%)',
            }}
          />

          {/* Expressive Face */}
          <div
            style={{
              transform: `translate(${look.x}px, ${look.y}px)`,
            }}
            className="relative flex flex-col items-center justify-center transition-transform duration-75"
          >
            {/* Eyes Row */}
            <div className="flex items-center gap-3.5">
              {[0, 1].map((eye) => (
                <motion.div
                  key={eye}
                  animate={{ height: eyeHeight }}
                  transition={{ duration: 0.12 }}
                  className="relative w-2.5 overflow-hidden rounded-full bg-[#121211]"
                >
                  {!isBlinking && mood !== 'sleepy' && (
                    <span className="absolute top-1 left-0.5 h-1 w-1 rounded-full bg-white" />
                  )}
                </motion.div>
              ))}
            </div>

            {/* Subtle Blush + Minimal Expression */}
            <div className="mt-1.5 flex items-center gap-4">
              <span className="h-1 w-2 rounded-full bg-[#8C6D46]/25 blur-[0.5px]" />
              {mood === 'surprised' ? (
                <span className="h-1.5 w-1.5 rounded-full border border-[#121211]/70" />
              ) : mood === 'excited' || mood === 'happy' ? (
                <span className="h-1 w-2.5 rounded-b-full border-b-[1.5px] border-[#121211]/80" />
              ) : (
                <span className="h-[1.5px] w-2 rounded-full bg-[#121211]/55" />
              )}
              <span className="h-1 w-2 rounded-full bg-[#8C6D46]/25 blur-[0.5px]" />
            </div>
          </div>

          {/* Live Status Dot */}
          <span className="absolute top-1 right-1 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1E5E44] opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-white bg-[#1E5E44]" />
          </span>
        </button>
      </motion.div>
    </div>
  );
}
