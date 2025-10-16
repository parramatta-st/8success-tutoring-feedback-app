
export default function handler(req, res) {
  const pub = {};
  for (const k of Object.keys(process.env)) {
    if (k.startsWith('NEXT_PUBLIC_')) pub[k] = process.env[k];
  }
  res.status(200).json(pub);
}
