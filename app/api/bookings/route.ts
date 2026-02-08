
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // 1. Validation (Simple)
        if (!body.patientName || !body.patientEmail || !body.date) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const newAppointment = {
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            ...body,
            status: 'confirmed'
        };

        // 2. Save to Local File (Simulating Database for Demo)
        // Ensure data directory exists
        const dataDir = path.join(process.cwd(), 'data');
        if (!fs.existsSync(dataDir)) {
            fs.mkdirSync(dataDir);
        }

        const filePath = path.join(dataDir, 'appointments.json');
        let appointments = [];

        if (fs.existsSync(filePath)) {
            const fileData = fs.readFileSync(filePath, 'utf-8');
            appointments = JSON.parse(fileData);
        }

        appointments.push(newAppointment);
        fs.writeFileSync(filePath, JSON.stringify(appointments, null, 2));


        // 3. Trigger External Automation (n8n / Make) - The "Efficient" Way
        const WEBHOOK_URL = process.env.NEXT_PUBLIC_AUTOMATION_WEBHOOK_URL;

        if (WEBHOOK_URL) {
            try {
                // Fire and forget (don't wait for it to slow down the user)
                fetch(WEBHOOK_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(newAppointment)
                }).catch(err => console.error("Webhook trigger failed:", err));
            } catch (e) {
                console.error("Failed to trigger webhook", e);
            }
        }

        return NextResponse.json({
            success: true,
            message: 'Appointment reserved',
            id: newAppointment.id
        });

    } catch (error) {
        console.error('Booking Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
