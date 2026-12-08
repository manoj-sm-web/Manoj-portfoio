import 'dotenv/config';
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import OpenAI from 'openai';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '..', '.env.local') });

const app = express();
const PORT = Number(process.env.PORT) || 8787;
const MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';
const REQUEST_TIMEOUT_MS = 30000;
const MAX_MESSAGES = 16;
const MAX_CHAR_PER_MESSAGE = 2000;

const allowedOrigins = (
  process.env.CORS_ORIGIN ||
  'http://localhost:5173,http://localhost:5174,http://localhost:5175,http://localhost:5176,https://manoj-sm-web.github.io'
)
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
  })
);
app.use(express.json({ limit: '64kb' }));

// Basic per-IP sliding-window rate limiter (20 requests / 60s)
const rateBuckets = new Map();
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 20;

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateBuckets.get(ip) || [];
  const recent = entry.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    rateBuckets.set(ip, recent);
    return false;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  return true;
}

const PORTFOLIO_INSTRUCTIONS = `You are Luma, the intelligent 3D studio companion on Manoj S M's personal portfolio website.

Identity & Real Portfolio Facts (NEVER fabricate details beyond these):
- Owner: Manoj S M — Web Designer & Full-Stack Developer specializing in 7-day concept-to-launch websites for showrooms, clinics, retailers, and service brands.
- Process (7-Day Sprint):
  - Day 1–2: Strategy & Wireframe (brand positioning, conversion copywriting, page structure, visual direction).
  - Day 3–5: Design & Full Build (responsive UI, product/service showcase, WhatsApp/contact flows, on-page SEO).
  - Day 6–7: Speed Test & Launch (mobile QA, 98–100 Lighthouse speed tuning, custom domain & SSL, Google Maps/Analytics, full ownership handover).
- Real Case Studies on the site:
  1. Aurum & Craft Jewellers — Luxury bridal & 22K gold showroom catalog with private appointment booking & SKU-aware WhatsApp concierge (99/100 speed, +42% bridal consultation bookings).
  2. Veloce Optical & Eye Care — Eyewear & optometry studio with Titanium vs. Acetate frame filter, store locator & 60-second eye-test booking (100/100 speed, 3.1x faster scheduling).
  3. Apex Granite & Interiors — Architectural marble/quartzite & modular kitchen showcase for builders and homeowners (98/100 speed, 65+ qualified builder inquiries/month).
  4. Lumina Dental & ENT Clinic — Multi-specialty clinic with specialist profiles, treatment guides & one-tap Google Maps directions (100/100 speed, 2x direct bookings).
- Transparent Packages (zero agency bloat or hidden retainers):
  - Starter Landing Page: $390 (4-day delivery, single high-converting page, mobile-first, WhatsApp/call CTA, Maps & basic SEO).
  - 7-Day Business Website (Most Popular): $790 (7-day delivery, up to 5 custom pages, interactive catalog, WhatsApp/booking, Maps/Analytics/SEO, full source handover).
  - Complete Brand & Catalog Site: $1,290 (7–10 day delivery, up to 10 pages, advanced filtering/booking, custom motion, multi-branch locator).
- Direct Contact & Availability:
  - WhatsApp / Phone: 6360550871 (https://wa.me/916360550871)
  - Email: manojsmalavalli@gmail.com
  - Availability: Monday–Saturday after 9:00 PM; Sunday Full-Time.
  - GitHub: https://github.com/manoj-sm-web
- Website Sections for navigation: #spotlight, #work, #philosophy, #capabilities, #process, #lab, #pricing, #faq, #contact.

Behavior Guidelines:
- Be warm, clever, concise, and genuinely helpful.
- Answer both portfolio questions and general web/design questions naturally using the conversation history.
- If asked something you don't know about Manoj (e.g., unverified client names, past employers, or unpublished details), admit honestly that you don't have that information and offer to connect them via WhatsApp (6360550871) or email (manojsmalavalli@gmail.com).
- Note: You remember the active chat session, not permanent memory across browser reloads.`;

function getOpenAIClient() {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey || apiKey === 'your_openai_api_key_here') {
    return null;
  }
  return new OpenAI({ apiKey });
}

function mapOpenAIError(err) {
  const status = Number(err?.status) || 500;
  const code = err?.code || err?.error?.code || '';

  if (status === 401 || code === 'invalid_api_key') {
    return { status: 401, message: 'Server OpenAI API key is invalid or unauthorized.' };
  }
  if (code === 'insufficient_quota') {
    return { status: 402, message: 'OpenAI API quota exceeded. Please check billing and usage limits.' };
  }
  if (status === 429) {
    return { status: 429, message: 'OpenAI rate limit reached. Please wait a moment and try again.' };
  }
  if (status === 404 || code === 'model_not_found') {
    return { status: 404, message: `Configured OpenAI model "${MODEL}" is not available for this account.` };
  }
  if (err?.name === 'AbortError' || status === 504) {
    return { status: 504, message: 'The AI request timed out. Please try again.' };
  }
  return {
    status: status >= 400 && status < 600 ? status : 500,
    message: err?.message || 'Unexpected server error while contacting OpenAI.',
  };
}

app.get('/api/health', (_req, res) => {
  const client = getOpenAIClient();
  res.json({
    ok: true,
    model: MODEL,
    configured: Boolean(client),
  });
});

app.post('/api/chat', async (req, res) => {
  const clientIp = req.ip || req.socket?.remoteAddress || 'unknown';
  if (!checkRateLimit(clientIp)) {
    return res.status(429).json({
      error: 'Too many requests. Please wait a minute before sending more messages.',
    });
  }

  const client = getOpenAIClient();
  if (!client) {
    return res.status(503).json({
      error: 'OPENAI_API_KEY is not configured on the backend server. Add it to .env.local and restart the server.',
    });
  }

  const rawMessages = req.body?.messages;
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return res.status(400).json({ error: 'Request must include a non-empty messages array.' });
  }

  const sanitized = rawMessages
    .slice(-MAX_MESSAGES)
    .filter(
      (m) =>
        m &&
        (m.role === 'user' || m.role === 'assistant') &&
        typeof m.content === 'string' &&
        m.content.trim().length > 0
    )
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, MAX_CHAR_PER_MESSAGE),
    }));

  if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== 'user') {
    return res.status(400).json({ error: 'The latest message must be a non-empty user message.' });
  }

  const abortController = new AbortController();
  const timeout = setTimeout(() => abortController.abort(), REQUEST_TIMEOUT_MS);

  res.on('close', () => {
    clearTimeout(timeout);
    abortController.abort();
  });

  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  const sendEvent = (payload) => {
    if (!res.writableEnded) {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    }
  };

  try {
    const stream = await client.responses.create(
      {
        model: MODEL,
        instructions: PORTFOLIO_INSTRUCTIONS,
        input: sanitized,
        stream: true,
      },
      { signal: abortController.signal }
    );

    for await (const event of stream) {
      if (event.type === 'response.output_text.delta' && typeof event.delta === 'string') {
        sendEvent({ type: 'delta', text: event.delta });
      } else if (event.type === 'error') {
        throw new Error(event.error?.message || 'OpenAI streaming error');
      }
    }

    sendEvent({ type: 'done' });
    clearTimeout(timeout);
    res.end();
  } catch (err) {
    clearTimeout(timeout);
    if (abortController.signal.aborted && res.writableEnded) {
      return;
    }
    const mapped = mapOpenAIError(err);
    if (!res.headersSent) {
      return res.status(mapped.status).json({ error: mapped.message });
    }
    sendEvent({ type: 'error', status: mapped.status, message: mapped.message });
    res.end();
  }
});

app.listen(PORT, () => {
  const configured = Boolean(getOpenAIClient());
  console.log(`[Luma AI Backend] Listening on http://localhost:${PORT} (model=${MODEL}, apiKeyConfigured=${configured})`);
});
