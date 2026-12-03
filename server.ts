import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface EnquiryPayload {
  name: string;
  phone: string;
  businessName: string;
  city: string;
  service: string;
  monthlyBudget?: string;
  message?: string;
}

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
const recentEnquiries: Array<{ id: string; receivedAt: string; service: string; city: string }> = [];

function sanitizeString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function validatePhone(phone: string): boolean {
  const digits = phone.replace(/[\s\-()+]/g, '');
  return digits.length >= 10 && digits.length <= 15 && /^\d+$/.test(digits);
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isCompiledJs = __filename.endsWith('.js');
  const isProduction = process.env.NODE_ENV === 'production' || isCompiledJs;

  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | null;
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
    const enquiry: EnquiryPayload = {
      name,
      phone,
      businessName,
      city,
      service: normalizedService,
      monthlyBudget,
      message,
    };

    const referenceId = `SA-${Date.now().toString(36).toUpperCase()}`;
    recentEnquiries.unshift({
      id: referenceId,
      receivedAt: new Date().toISOString(),
      service: enquiry.service,
      city: enquiry.city,
    });
    if (recentEnquiries.length > 100) {
      recentEnquiries.pop();
    }

    const whatsappSummary = encodeURIComponent(
      `Hello Supreme Ads, I just submitted an enquiry (${referenceId}).\nName: ${enquiry.name}\nBusiness: ${enquiry.businessName}\nCity: ${enquiry.city}\nFocus: ${enquiry.service}${enquiry.monthlyBudget ? `\nMonthly Ad Spend: ${enquiry.monthlyBudget}` : ''}`
    );

    res.status(201).json({
      ok: true,
      referenceId,
      whatsappUrl: `https://wa.me/919667173693?text=${whatsappSummary}`,
      message: 'Your enquiry has been received. Our team will reach out shortly, or you can message us directly on WhatsApp.',
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    const indexFile = path.join(distPath, 'index.html');

    if (!fs.existsSync(indexFile)) {
      console.log('Production dist/ build not found; building frontend bundle...');
      const { build } = await import('vite');
      await build({ root: __dirname });
    }

    app.use(express.static(distPath, { index: false }));

    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ ok: false, error: 'Not found' });
        return;
      }
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(500).send('Application build not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Supreme Ads server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
