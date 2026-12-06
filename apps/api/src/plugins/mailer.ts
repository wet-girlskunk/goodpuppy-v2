import nodemailer from "nodemailer";

function requireEnv(name:string): string {
    const v = process.env[name];
    if (!v) throw new Error(`missing env var ${name}`);
    return v
}

const transporter = nodemailer.createTransport({
    host: requireEnv("SMTP_HOST"),
    port: 587,
    secure: false,
    requireTLS: true,
    auth: {user:requireEnv("SMTP_USER"), pass: requireEnv("SMTP_KEY")}
})

interface MailOptions {
    to: string,
    subject: string,
    text: string,
    html?: string,
}

export async function sendMail({to, subject, text, html}: MailOptions) {
    return transporter.sendMail({
        from: '"GoodPuppy" <noreply@goodpuppy.app>',
        replyTo: "support@goodpuppy.app",
        to,
        subject,
        text,
        html,
    })
}