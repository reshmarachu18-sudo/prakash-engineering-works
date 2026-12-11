import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
    try {
        const data = await request.json();

        const name = String(data.name ?? "").trim();
        const email = String(data.email ?? "").trim();
        const phone = String(data.phone ?? "").trim();
        const service = String(data.service ?? "").trim();
        const message = String(data.message ?? "").trim();

        if (!name || !email || !service || !message) {
            return NextResponse.json(
                { error: "Please complete all required fields." },
                { status: 400 }
            );
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return NextResponse.json(
                { error: "Invalid email address." },
                { status: 400 }
            );
        }

        if (phone && !/^[6-9]\d{9}$/.test(phone)) {
            return NextResponse.json(
                { error: "Invalid mobile number." },
                { status: 400 }
            );
        }

        if (
            name.length > 100 ||
            email.length > 254 ||
            service.length > 100 ||
            message.length > 5000
        ) {
            return NextResponse.json(
                { error: "Input exceeds the permitted length." },
                { status: 400 }
            );
        }

        const allowedServices = [
            "Engineering Works",
            "Metal Fabrication",
            "Structural Works",
            "Roofing Solutions",
            "Gates & Railings",
            "Steel Pergolas",
            "Other Requirements",
        ];

        if (!allowedServices.includes(service)) {
            return NextResponse.json(
                { error: "Please select a valid service." },
                { status: 400 }
            );
        }

        const apiKey = process.env.RESEND_API_KEY;
        const recipient = process.env.CONTACT_EMAIL;
        const sender = process.env.RESEND_FROM_EMAIL;

        if (!apiKey || !recipient || !sender) {
            return NextResponse.json(
                { error: "Email service is not configured." },
                { status: 500 }
            );
        }

        const resend = new Resend(apiKey);

        const { error } = await resend.emails.send({
            from: sender,
            to: recipient,
            replyTo: email,
            subject: `New Project Enquiry - ${service}`,
            text: `
New enquiry from Prakash Engineering Works website

Name: ${name}
Email: ${email}
Phone: ${phone || "Not provided"}
Service: ${service}

Message:
${message}
            `,
        });

        if (error) {
            console.error("Resend error:", error);

            return NextResponse.json(
                { error: "Unable to send your message. Please try again." },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Your message has been submitted successfully.",
        });

    } catch (error) {
        console.error("Contact form error:", error);

        return NextResponse.json(
            { error: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }
}