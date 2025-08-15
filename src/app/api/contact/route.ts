import { NextResponse } from 'next/server';
import { z } from 'zod';
import clientPromise from '@/lib/mongodb';
import nodemailer from 'nodemailer';

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = formSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }

    const { name, email, message } = parsed.data;

    // Save to MongoDB
    try {
      const client = await clientPromise;
      const db = client.db('portfoliodata');
      await db.collection('messages').insertOne({
        name,
        email,
        message,
        createdAt: new Date(),
      });
    } catch (dbError) {
      console.error('Database Error:', dbError);
      return NextResponse.json({ error: 'Failed to save message to database' }, { status: 500 });
    }

    // Send email
    try {
        const transporter = nodemailer.createTransport({
            host: process.env.EMAIL_SERVER_HOST,
            port: Number(process.env.EMAIL_SERVER_PORT),
            secure: true, 
            auth: {
                user: process.env.EMAIL_SERVER_USER,
                pass: process.env.EMAIL_SERVER_PASSWORD,
            },
        });

        await transporter.sendMail({
            from: `"${name}" <${process.env.EMAIL_SERVER_USER}>`,
            to: process.env.EMAIL_TO,
            replyTo: email,
            subject: `New message from ${name} via portfolio`,
            html: `<p>You have a new message from your portfolio contact form.</p><br>
                   <p><strong>Name:</strong> ${name}</p>
                   <p><strong>Email:</strong> ${email}</p>
                   <p><strong>Message:</strong></p>
                   <p>${message}</p>`,
        });
    } catch (emailError) {
        console.error('Nodemailer Error: Failed to send email.', emailError);
        // We don't return an error to the user if only email fails,
        // as the message is already saved.
    }


    return NextResponse.json({ message: 'Message sent successfully' }, { status: 200 });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
