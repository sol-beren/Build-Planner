// Recebe o feedback do planejador e manda para um canal do Discord.
// Configure na Vercel: Settings > Environment Variables > DISCORD_WEBHOOK_URL
const hits = new Map(); // limite simples por IP (enquanto a função estiver quente)

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ ok: false, error: 'method' }); return; }
  const hook = process.env.DISCORD_WEBHOOK_URL;
  if (!hook) { res.status(503).json({ ok: false, error: 'not_configured' }); return; }

  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  b = b || {};
  if (b.website) { res.status(200).json({ ok: true }); return; } // campo-isca para robôs

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'x';
  const now = Date.now(), list = (hits.get(ip) || []).filter(t => now - t < 10 * 60 * 1000);
  if (list.length >= 5) { res.status(429).json({ ok: false, error: 'rate' }); return; }
  list.push(now); hits.set(ip, list);

  const clip = (v, n) => String(v == null ? '' : v).replace(/@(everyone|here)/g, '@​$1').slice(0, n);
  const msg = clip(b.message, 1800).trim();
  if (msg.length < 3) { res.status(400).json({ ok: false, error: 'empty' }); return; }
  const type = ({ bug: '🐞 Bug', idea: '💡 Sugestão', other: '💬 Outro' })[b.type] || '💬 Outro';
  const fields = [];
  if (b.contact) fields.push({ name: 'Contato', value: clip(b.contact, 200), inline: true });
  if (b.version) fields.push({ name: 'Versão', value: clip(b.version, 20), inline: true });
  if (b.lang) fields.push({ name: 'Idioma', value: clip(b.lang, 10), inline: true });
  if (b.info) fields.push({ name: 'Dados técnicos', value: clip(b.info, 900) });

  try {
    const r = await fetch(hook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'Breed Planner',
        allowed_mentions: { parse: [] },
        embeds: [{ title: type, description: msg, color: b.type === 'bug' ? 0xe5484d : b.type === 'idea' ? 0x3fb950 : 0x8b949e, fields, timestamp: new Date().toISOString() }]
      })
    });
    if (!r.ok) { res.status(502).json({ ok: false, error: 'discord' }); return; }
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(502).json({ ok: false, error: 'discord' });
  }
};
