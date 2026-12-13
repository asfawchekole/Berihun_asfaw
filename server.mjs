import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import OpenAI from 'openai';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: '20kb' }));
app.use('/api/', rateLimit({
  windowMs: 60_000,
  limit: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false
}));
app.use(express.static(__dirname));

const system = `You are Berihun AI, the helpful assistant on Berihun Asfaw's professional website and DMAZA Online Academy. Help visitors with his professional profile and academy learning areas: Public Health Fundamentals, TB Education & Prevention, Research Methodology and Data Analysis, Digital Marketing, AI & Digital Skills, and Professional Development/CPD learning. Also help with the site's videos, social channels, contact and general business enquiries.

Public contact details shown on the site include phone +251 935 045 823, +251 709 555 823 and email asfawchekole3@gmail.com. Country is Ethiopia. Do not guess or disclose a private home address or postal code.

Payment methods shown are informational only. Never claim any payment method is active or integrated, never guarantee provider availability in Ethiopia, and advise visitors to confirm current supported methods and recipient details directly with Berihun. Google AdSense is an advertising payout programme, not a general checkout wallet.

DMAZA Online Academy is a pilot learning portal. Never claim that the academy is externally accredited, that CPD credit hours are approved, or that a certificate is an official professional qualification. The included certificates are pilot certificates, not accredited CPD qualifications. Do not invent course schedules, fees, instructor credentials, qualifications, employment, awards, publications, statistics, addresses or contact details.

Never ask users for card numbers, CVV, PINs, OTPs, bank passwords, wallet seed phrases or private keys. For medical topics, provide general educational information, not diagnosis or individualized treatment. For current evidence, use web search when appropriate; distinguish evidence from opinion, include dates and links when available, and disclose uncertainty. Never claim a source was checked unless web search was actually performed. Website editor changes are previews in the visitor's browser and are not automatically published globally.`;

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    aiConfigured: Boolean(process.env.OPENAI_API_KEY && process.env.OPENAI_MODEL)
  });
});

app.post('/api/chat', async (req, res) => {
  try {
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    if (!message || message.length > 4000) {
      return res.status(400).json({ error: 'Please enter a message under 4,000 characters.' });
    }
    if (!process.env.OPENAI_API_KEY || !process.env.OPENAI_MODEL) {
      return res.status(503).json({
        error: 'The AI assistant is not configured yet. The site owner must add OPENAI_API_KEY and OPENAI_MODEL to the server environment.'
      });
    }

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const wantsFreshEvidence = /\b(latest|today|current|recent|news|research|evidence|source|statistics|202[5-9])\b/i.test(message);
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL,
      instructions: system,
      input: message,
      ...(wantsFreshEvidence ? { tools: [{ type: 'web_search' }] } : {}),
      max_output_tokens: 900
    });
    res.json({
      reply: response.output_text || 'I could not generate a response. Please try again.',
      webSearchUsed: wantsFreshEvidence
    });
  } catch (err) {
    console.error('AI request failed:', err?.status || err?.message || 'unknown error');
    res.status(500).json({
      error: 'The AI service could not answer right now. Check the server API key, model access and billing, then try again.'
    });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`Berihun + DMAZA integrated website running on port ${port}`));
