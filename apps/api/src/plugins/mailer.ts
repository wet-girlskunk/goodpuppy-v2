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

export async function sendPasswordResetEmail(email: string, token: string) {
    await sendMail({
        to: email,
        subject: "goodpuppy password reset",
        text: `hi!\nyou requested to reset your password\nbelow is a link valid for 30 minutes, please click or paste into your browser to reset your password.\n https://goodpuppy.app/reset-password?token=${token}`
    })
}