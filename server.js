import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const VALID_SERVICES = new Set([
  'Meta Ads & Performance Marketing',
  'Lead Generation',
  'Real Estate Marketing',
  'Event & Wedding Marketing',
  'Private Theatre Marketing',
  'B2B & B2C Marketing',
  'D2C & E-commerce Growth',
  'Product Launch Campaigns',
  'Social Media Management',
  'CRM & Sales Automation',
  'Lead Management Systems',
  'Website Development',
  'Complete Growth System',
]);

// Bounded in-memory log of recent enquiries for runtime continuity without leaking PII
const recentEnquiries = [];

function sanitizeString(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function validatePhone(phone) {
  const digits = phone.replace(/[\s\-()+]/g, '');
  return digits.length >= 10 && digits.length <= 15 && /^\d+$/.test(digits);
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/contact', (req, res) => {
    const body = req.body;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    const name = sanitizeString(body.name, 100);
    const phone = sanitizeString(body.phone, 24);
    const businessName = sanitizeString(body.businessName, 140);
    const city = sanitizeString(body.city, 80);
    const service = sanitizeString(body.service, 80);
    const monthlyBudget = sanitizeString(body.monthlyBudget, 60);
    const message = sanitizeString(body.message, 1200);

    if (name.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your name (at least 2 characters).' });
      return;
    }

    if (!validatePhone(phone)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid 10-digit mobile or WhatsApp number.' });
      return;
    }

    if (businessName.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your business or brand name.' });
      return;
    }

    if (city.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your city.' });
      return;
    }

    const normalizedService = VALID_SERVICES.has(service) ? service : 'Complete Growth System';
    const referenceId = `SA-${Date.now().toString(36).toUpperCase()}`;

    recentEnquiries.unshift({
      id: referenceId,
      receivedAt: new Date().toISOString(),
      service: normalizedService,
      city,
      hasMessage: Boolean(message),
    });
    if (recentEnquiries.length > 100) {
      recentEnquiries.pop();
    }

    const whatsappSummary = encodeURIComponent(
      `Hello Supreme Ads, I just submitted an enquiry (${referenceId}).\nName: ${name}\nBusiness: ${businessName}\nCity: ${city}\nFocus: ${normalizedService}${monthlyBudget ? `\nMonthly Ad Spend: ${monthlyBudget}` : ''}`
    );

    res.status(201).json({
      ok: true,
      referenceId,
      whatsappUrl: `https://wa.me/919667173693?text=${whatsappSummary}`,
      message: 'Your enquiry has been received. Our team will reach out shortly, or you can message us directly on WhatsApp.',
    });
  });

  const distPath = path.resolve(__dirname, 'dist');
  const indexFile = path.join(distPath, 'index.html');

  if (!fs.existsSync(indexFile)) {
    console.log('Production dist/ build not found; building frontend bundle...');
    const { build } = await import('vite');
    await build({ root: __dirname });
  }

  app.use(
    '/assets',
    express.static(path.join(distPath, 'assets'), {
      maxAge: '1y',
      immutable: true,
    })
  );

  app.use(express.static(distPath, { index: false }));

  app.get('*', (req, res) => {
    if (req.path.startsWith('/api/')) {
      res.status(404).json({ ok: false, error: 'Not found' });
      return;
    }
    if (fs.existsSync(indexFile)) {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.sendFile(indexFile);
    } else {
      res.status(500).send('Application build not found.');
    }
  });

  app.listen(port, '0.0.0.0', () => {
    console.log(`Supreme Ads server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
