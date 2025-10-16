
export default async function handler(req, res) {
  try {
    const { password } = req.body || {};
    if (!password) return res.status(400).json({ error: 'No password' });
    if (password !== (process.env.TUTOR_PASSWORD || 'st2025')) return res.status(401).json({ error: 'Wrong password' });
    res.setHeader('Set-Cookie', `st_auth=1; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60*60*8}`);
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: String(e) });
  }
}
