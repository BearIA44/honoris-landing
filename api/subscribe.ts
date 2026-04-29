import type { VercelRequest, VercelResponse } from '@vercel/node';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email('Adresse email invalide').max(254),
  segment: z.string().max(80).optional().default(''),
  // Honeypot — must stay empty. Bots fill it; humans don't see it.
  website: z.string().max(0).optional().default(''),
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res
      .status(400)
      .json({ ok: false, error: 'Payload invalide', issues: parsed.error.issues });
  }
  const { email, segment, website } = parsed.data;

  // Silent honeypot trip — pretend success, do nothing.
  if (website && website.length > 0) {
    return res.status(200).json({ ok: true });
  }

  const apiKey = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_LIST_ID);

  if (!apiKey || !Number.isFinite(listId)) {
    console.error('[subscribe] Missing BREVO_API_KEY or BREVO_LIST_ID env vars');
    return res.status(500).json({ ok: false, error: 'Server not configured' });
  }

  try {
    const brevoRes = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify({
        email,
        listIds: [listId],
        updateEnabled: true, // re-submitting the same email just refreshes attributes
        attributes: {
          PROFILE: segment || 'Non précisé',
          SOURCE: 'landing-beta',
        },
      }),
    });

    // 201 = created, 204 = updated, both are fine
    if (brevoRes.status === 201 || brevoRes.status === 204) {
      return res.status(200).json({ ok: true });
    }

    const body = await brevoRes.json().catch(() => ({} as Record<string, unknown>));
    // Already in the list — surface as success, the user doesn't need to know
    if (
      (body as { code?: string })?.code === 'duplicate_parameter' ||
      String((body as { message?: string })?.message ?? '').includes('already exists')
    ) {
      return res.status(200).json({ ok: true, duplicate: true });
    }

    console.error('[subscribe] Brevo error', brevoRes.status, body);
    return res.status(502).json({ ok: false, error: 'Upstream error' });
  } catch (err) {
    console.error('[subscribe] Network error', err);
    return res.status(500).json({ ok: false, error: 'Network error' });
  }
}
