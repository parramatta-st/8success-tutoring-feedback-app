
import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const { studentName, parentName, parentEmail, yearLevel, subject, topic, lesson, message } = req.body || {};
    if (!parentEmail || !message) return res.status(400).json({ error: 'Missing fields' });

    const user = process.env.MAIL_USER;
    const pass = process.env.MAIL_PASS;
    if (!user || !pass) return res.status(500).json({ error: 'Mail credentials not set' });

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass },
    });

    const mailOptions = {
      from: `Success Tutoring <${user}>`,
      to: parentEmail,
      replyTo: process.env.REPLY_TO || user,
      subject: `${studentName} – ${subject} • ${topic} • ${lesson}`,
      text: `Hi ${parentName || 'Parent'},\n\n${message}\n\nKind regards,\nSuccess Tutoring Parramatta`,
    };

    const info = await transporter.sendMail(mailOptions);
    res.status(200).json({ ok: true, id: info.messageId });
  } catch (e) {
    res.status(500).json({ error: String(e) });
  }
}
