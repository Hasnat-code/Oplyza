import express from 'express';
import nodemailer from 'nodemailer';

const defaultRecipient = 'hasnatimtiaz949@gmail.com';
const emailPattern = /^[^\s@<>(),;:\\"\[\]]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;
const unavailable = 'Email delivery is temporarily unavailable. Please try again later.';

export function createContactRouter(env) {
  const router = express.Router();
  const recipient = env.CONTACT_TO?.trim() || defaultRecipient;
  const sender = env.CONTACT_SMTP_USER?.trim() || recipient;
  const password = env.CONTACT_GMAIL_APP_PASSWORD?.replace(/\s/g, '');
  const transport = password && nodemailer.createTransport({
    service: 'gmail',
    auth: { user: sender, pass: password },
    connectionTimeout: 7000,
    greetingTimeout: 7000,
    socketTimeout: 10000,
  });

  const attempts = new Map();
  let windowStart = Date.now();
  let total = 0;

  router.post('/api/contact',
    express.json({ limit: '1kb' }),
    express.urlencoded({ extended: false, limit: '1kb', parameterLimit: 1 }),
    async (req, res) => {
      res.set('Cache-Control', 'no-store');
      const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
      const localPart = email.split('@', 1)[0];
      if (
        email.length > 254 || localPart.length > 64 || !emailPattern.test(email) ||
        localPart.startsWith('.') || localPart.endsWith('.') || localPart.includes('..')
      ) {
        return res.status(400).json({ message: 'Enter a valid email address.' });
      }
      if (!transport) return res.status(503).json({ message: unavailable });

      // Bound form notifications across this server process, including behind a proxy.
      const now = Date.now();
      const windowMs = 10 * 60 * 1000;
      if (now - windowStart >= windowMs) {
        attempts.clear();
        total = 0;
        windowStart = now;
      }
      const ip = req.ip || req.socket.remoteAddress || 'unknown';
      const count = attempts.get(ip) || 0;
      if (count >= 5 || total >= 30) {
        res.set('Retry-After', String(Math.ceil((windowStart + windowMs - now) / 1000)));
        return res.status(429).json({ message: 'Too many requests. Please try again in a few minutes.' });
      }
      attempts.set(ip, count + 1);
      total++;

      try {
        const delivery = await transport.sendMail({
          from: { name: 'Oplyza Website', address: sender },
          to: { address: recipient, name: 'Oplyza' },
          replyTo: { address: email, name: '' },
          subject: 'New contact request from Oplyza',
          text: 'A visitor requested a follow-up on the Oplyza website.\n\nEmail: ' + email,
        });
        if (!delivery.accepted.length) return res.status(502).json({ message: unavailable });
        return res.json({ ok: true });
      } catch (error) {
        console.error('Contact email delivery failed:', error.code || 'SMTP error');
        return res.status(502).json({ message: unavailable });
      }
    }
  );

  router.all('/api/contact', (_, res) => {
    res.set('Allow', 'POST').status(405).json({ message: 'Use the contact form to send an email.' });
  });
  router.use((error, req, res, next) => {
    if (req.path !== '/api/contact') return next(error);
    if (error.status === 413) return res.status(413).json({ message: 'The email submission is too large.' });
    return res.status(400).json({ message: 'Enter a valid email address.' });
  });

  return router;
}
