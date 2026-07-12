import validator from "validator";
import nodemailer from "nodemailer";
import Contact from "../models/Contact.js";

export async function createContact(req, res, next) {
  try {
    const { name, email, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ error: "name, email and message are required" });
    }
    if (!validator.isEmail(email)) {
      return res.status(400).json({ error: "Invalid email" });
    }
    if (message.length < 10) {
      return res.status(400).json({ error: "Message is too short" });
    }

    const doc = await Contact.create({
      name: validator.escape(name),
      email,
      message: validator.escape(message),
      ip: req.ip,
      userAgent: req.get("user-agent") || "",
    });

    // Fire and forget email
    sendEmail({ name, email, message }).catch((e) =>
      console.warn("Email send failed:", e.message)
    );

    res.status(201).json({ ok: true, id: doc._id });
  } catch (err) {
    next(err);
  }
}

async function sendEmail({ name, email, message }) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_RECIPIENT } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return;

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  await transporter.sendMail({
    from: `"Portfolio Contact" <${SMTP_USER}>`,
    to: CONTACT_RECIPIENT || SMTP_USER,
    replyTo: email,
    subject: `New portfolio message from ${name}`,
    text: `${message}\n\n— ${name} <${email}>`,
    html: `<div style="font-family:system-ui;line-height:1.5">
      <h2 style="color:#22d3ee">New portfolio message</h2>
      <p><b>From:</b> ${name} &lt;${email}&gt;</p>
      <p style="white-space:pre-wrap">${message}</p>
    </div>`,
  });
}