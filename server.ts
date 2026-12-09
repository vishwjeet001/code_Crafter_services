import express from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { createServer as createViteServer } from 'vite';
import {
  validateContactForm,
  validateInternshipForm,
  validateCareersForm,
} from './src/utils/validation.ts';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Fixed, non-user-controlled server persistence directory
const DATA_DIR = path.resolve(process.cwd(), 'data');
const SUBMISSIONS_FILE = path.join(DATA_DIR, 'submissions.json');

interface StoredSubmission {
  referenceId: string;
  type: 'contact' | 'internship' | 'careers';
  receivedAt: string;
  payload: Record<string, string | undefined>;
}

// Simple in-memory per-IP rate limiter (max 25 form submissions per 15 min)
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX = 25;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const key = ip || 'unknown';
  const entry = rateBuckets.get(key);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX) {
    return false;
  }
  entry.count += 1;
  return true;
}

function createReferenceId(prefix: string): string {
  const shortHex = crypto.randomBytes(3).toString('hex').toUpperCase();
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  return `${prefix}-${datePart}-${shortHex}`;
}

function persistSubmission(record: StoredSubmission): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  let existing: StoredSubmission[] = [];
  if (fs.existsSync(SUBMISSIONS_FILE)) {
    try {
      const raw = fs.readFileSync(SUBMISSIONS_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
  }
  existing.push(record);
  const tempPath = `${SUBMISSIONS_FILE}.${crypto.randomBytes(4).toString('hex')}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(existing, null, 2), 'utf8');
  fs.renameSync(tempPath, SUBMISSIONS_FILE);
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'Code Crafters Services' });
  });

  app.post('/api/contact', (req, res) => {
    if (!checkRateLimit(req.ip || '')) {
      res.status(429).json({
        ok: false,
        error: 'Too many submissions in a short period. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const result = validateContactForm(body);
    if (!result.valid) {
      res.status(400).json({ ok: false, errors: result.errors });
      return;
    }

    const referenceId = createReferenceId('CC-ENQ');
    const receivedAt = new Date().toISOString();

    try {
      persistSubmission({
        referenceId,
        type: 'contact',
        receivedAt,
        payload: { ...result.sanitized },
      });
    } catch (err) {
      console.error('Failed to persist contact enquiry:', err);
      res.status(500).json({
        ok: false,
        error: 'We could not record your enquiry right now. Please email info@code-crafter.in directly.',
      });
      return;
    }

    res.status(201).json({
      ok: true,
      referenceId,
      receivedAt,
      name: result.sanitized.name,
    });
  });

  app.post('/api/internship', (req, res) => {
    if (!checkRateLimit(req.ip || '')) {
      res.status(429).json({
        ok: false,
        error: 'Too many submissions in a short period. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const result = validateInternshipForm(body);
    if (!result.valid) {
      res.status(400).json({ ok: false, errors: result.errors });
      return;
    }

    const referenceId = createReferenceId('CC-INT');
    const receivedAt = new Date().toISOString();

    try {
      persistSubmission({
        referenceId,
        type: 'internship',
        receivedAt,
        payload: { ...result.sanitized },
      });
    } catch (err) {
      console.error('Failed to persist internship application:', err);
      res.status(500).json({
        ok: false,
        error: 'We could not record your application right now. Please email info@code-crafter.in directly.',
      });
      return;
    }

    res.status(201).json({
      ok: true,
      referenceId,
      receivedAt,
      fullName: result.sanitized.fullName,
      duration: result.sanitized.duration,
      track: result.sanitized.track,
    });
  });

  app.post('/api/careers', (req, res) => {
    if (!checkRateLimit(req.ip || '')) {
      res.status(429).json({
        ok: false,
        error: 'Too many submissions in a short period. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const result = validateCareersForm(body);
    if (!result.valid) {
      res.status(400).json({ ok: false, errors: result.errors });
      return;
    }

    const referenceId = createReferenceId('CC-TAL');
    const receivedAt = new Date().toISOString();

    try {
      persistSubmission({
        referenceId,
        type: 'careers',
        receivedAt,
        payload: { ...result.sanitized },
      });
    } catch (err) {
      console.error('Failed to persist careers submission:', err);
      res.status(500).json({
        ok: false,
        error: 'We could not record your profile right now. Please email info@code-crafter.in directly.',
      });
      return;
    }

    res.status(201).json({
      ok: true,
      referenceId,
      receivedAt,
      fullName: result.sanitized.fullName,
      roleFocus: result.sanitized.roleFocus,
    });
  });

  // Return 404 for unknown API paths
  app.use('/api', (_req, res) => {
    res.status(404).json({ ok: false, error: 'Endpoint not found.' });
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Code Crafters Services server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
