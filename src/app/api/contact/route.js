import nodemailer from "nodemailer";

const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
};

function jsonResponse(body, init = {}) {
    return Response.json(body, {
        ...init,
        headers: { ...corsHeaders, ...init.headers },
    });
}

export async function OPTIONS() {
    return new Response(null, { status: 204, headers: corsHeaders });
}

// Escape HTML so user input can't inject markup into the email body.
function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

export async function POST(request) {
    try {
        let payload;
        try {
            payload = await request.json();
        } catch {
            return jsonResponse({ error: "Invalid request body." }, { status: 400 });
        }

        const { name, email, phone, service, message } = payload ?? {};

        if (
            typeof name !== "string" || !name.trim() || name.length > 100 ||
            typeof phone !== "string" || !phone.trim() || phone.length > 20 ||
            typeof service !== "string" || !service.trim() || service.length > 200 ||
            (email != null && (typeof email !== "string" || email.length > 254)) ||
            (message != null && (typeof message !== "string" || message.length > 2000))
        ) {
            return jsonResponse(
                { error: "Please provide a valid name, phone, service, email, and message." },
                { status: 400 }
            );
        }

        const requiredSettings = ["SMTP_HOST", "SMTP_USER", "SMTP_PASS", "CONTACT_EMAIL"];
        const missingSettings = requiredSettings.filter((key) => !process.env[key]?.trim());
        if (missingSettings.length) {
            console.error("Contact form is unavailable; missing server settings:", missingSettings.join(", "));
            return jsonResponse(
                { error: "Consultation requests are temporarily unavailable. Please contact us directly." },
                { status: 503 }
            );
        }

        const safeName = escapeHtml(name.trim());
        const safeEmail = escapeHtml(email?.trim());
        const safePhone = escapeHtml(phone.trim());
        const safeService = escapeHtml(service.trim());
        const safeMessage = escapeHtml(message?.trim() || "—").replace(/\n/g, "<br/>");

        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT) || 587,
            secure: process.env.SMTP_SECURE === "true",
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        await transporter.sendMail({
            from: `"Maven Esthetics" <${process.env.SMTP_USER}>`,
            to: process.env.CONTACT_EMAIL,
            ...(email?.trim() ? { replyTo: email.trim() } : {}),
            subject: `New Consultation Request — ${safeName}`,
            html: `
                <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #e3b16f;border-radius:12px;overflow:hidden;">
                    <div style="background:linear-gradient(180deg,#5a0060,#1f0035);padding:30px 24px;text-align:center;">
                        <h1 style="color:#e3b16f;margin:0;font-size:22px;letter-spacing:1px;">Maven Esthetics</h1>
                        <p style="color:#fff;margin:6px 0 0;font-size:13px;">New Consultation Request</p>
                    </div>
                    <div style="padding:28px 24px;background:#fff;">
                        <table style="width:100%;border-collapse:collapse;font-size:14px;color:#1f0035;">
                            <tr><td style="padding:8px 0;font-weight:bold;width:130px;">Name</td><td>${safeName}</td></tr>
                            <tr><td style="padding:8px 0;font-weight:bold;">Email</td><td>${safeEmail ? `<a href="mailto:${safeEmail}" style="color:#5a0060;">${safeEmail}</a>` : "—"}</td></tr>
                            <tr><td style="padding:8px 0;font-weight:bold;">Phone</td><td>${safePhone}</td></tr>
                            <tr><td style="padding:8px 0;font-weight:bold;">Service</td><td>${safeService}</td></tr>
                            <tr>
                                <td style="padding:8px 0;font-weight:bold;vertical-align:top;">Message</td>
                                <td style="padding:8px 0;line-height:1.6;">${safeMessage}</td>
                            </tr>
                        </table>
                    </div>
                    <div style="background:#f9f0ff;padding:14px 24px;text-align:center;font-size:12px;color:#888;">
                        Maven Esthetics — Consultation Request System
                    </div>
                </div>
            `,
        });

        return jsonResponse({ success: true });
    } catch (err) {
        console.error("Contact form error:", err);
        return jsonResponse(
            { error: "Failed to send message. Please try again." },
            { status: 500 }
        );
    }
}
