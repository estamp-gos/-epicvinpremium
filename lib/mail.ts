import nodemailer from "nodemailer";

/** Sends a notification email only when every SMTP env var is configured.
 *  Returns false (without throwing) when email is not connected yet. */
export async function sendNotification(subject: string, text: string): Promise<boolean> {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, SMTP_FROM, ORDER_NOTIFY_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !ORDER_NOTIFY_EMAIL) return false;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: SMTP_SECURE === "true",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  await transporter.sendMail({
    from: SMTP_FROM || SMTP_USER,
    to: ORDER_NOTIFY_EMAIL,
    subject,
    text,
  });
  return true;
}
