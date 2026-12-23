import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { validateIndianWhatsApp, isValidOptionalEmail } from '@/lib/validation';

const ADMIN_RECIPIENTS = ['official.livengage@gmail.com', 'support@livengage.com'];

const STRAPI_APP_NAME_MAP: Record<string, string> = {
  Vone: 'Poppo Live',
  'Vone App (Poppo Live)': 'Poppo Live',
  'Poppo Live': 'Poppo Live',
  'Chill Chat': 'Chamet',
  'Chill Chat (Chamet)': 'Chamet',
  Chamet: 'Chamet',
  Niki: 'Niki Live',
  'Niki Live': 'Niki Live',
  Bigo: 'Bigo Live',
  'Bigo Live': 'Bigo Live',
  Livestream: 'Other',
  'Not Sure': 'Other',
  Mico: 'Mico',
  Tango: 'Tango',
  UpLive: 'UpLive',
  'All Partner Apps': 'Other',
  Other: 'Other',
};

/**
 * Maps form platform labels to Strapi's allowed appName enumeration values.
 */
export function normalizeStrapiAppName(appName?: string): string {
  if (!appName) return 'Other';
  return STRAPI_APP_NAME_MAP[appName] || 'Other';
}

interface SubmissionRouteOptions {
  strapiCollection: 'contact-submissions' | 'agent-submissions' | 'host-submissions';
  subjectPrefix: string;
  introLabel: string;
  requireMessage?: boolean;
  requireEnquiryType?: boolean;
}

/**
 * Shared handler for contact, agent application, and host application API routes.
 */
export async function handleSubmissionPost(request: Request, options: SubmissionRouteOptions) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      phoneNumber,
      city,
      country,
      appName,
      app,
      enquiryType,
      gender,
      message,
      language,
      website,
      skipEmail,
    } = body;

    const reqLocale: 'en' | 'hi' = language === 'hi' ? 'hi' : 'en';

    // Honeypot anti-spam trap: silently accept bot requests without storing or emailing
    if (typeof website === 'string' && website.trim().length > 0) {
      return NextResponse.json(
        { success: true, strapiSaved: false, emailSent: false, message: 'Submission received.' },
        { status: 200 }
      );
    }

    const cleanName = typeof name === 'string' ? name.trim() : '';
    const cleanCity = typeof city === 'string' ? city.trim() : '';
    const cleanCountry = typeof country === 'string' && country.trim() ? country.trim() : 'India';
    const cleanApp = (typeof appName === 'string' && appName.trim()) || (typeof app === 'string' && app.trim()) || 'Not Sure';
    const cleanEnquiryType = typeof enquiryType === 'string' ? enquiryType.trim() : '';
    const cleanEmail = typeof email === 'string' ? email.trim() : '';
    const cleanMessage = typeof message === 'string' ? message.trim() : '';

    if (!cleanName) {
      return NextResponse.json(
        {
          success: false,
          message:
            reqLocale === 'hi'
              ? 'कृपया अपना पूरा नाम दर्ज करें।'
              : 'Full Name is required.',
        },
        { status: 400 }
      );
    }

    const phoneValidation = validateIndianWhatsApp(String(phoneNumber || ''), reqLocale);
    if (!phoneValidation.valid) {
      return NextResponse.json(
        {
          success: false,
          message:
            phoneValidation.error ||
            (reqLocale === 'hi'
              ? 'कृपया 10 अंकों का सही मोबाइल नंबर दर्ज करें।'
              : 'Please enter a valid 10-digit mobile number.'),
        },
        { status: 400 }
      );
    }

    if (!cleanCity) {
      return NextResponse.json(
        { success: false, message: 'City is required.' },
        { status: 400 }
      );
    }

    if (options.requireEnquiryType && !cleanEnquiryType) {
      return NextResponse.json(
        { success: false, message: 'Enquiry Type is required.' },
        { status: 400 }
      );
    }

    if (options.requireMessage && !cleanMessage) {
      return NextResponse.json(
        { success: false, message: 'Message is required.' },
        { status: 400 }
      );
    }

    if (cleanEmail && !isValidOptionalEmail(cleanEmail)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const formattedPhone = phoneValidation.formatted;
    const strapiEmail = cleanEmail || `wa.${phoneValidation.digits}@leads.livengage.com`;

    const summaryLines = [
      `Type: ${options.introLabel}`,
      cleanEnquiryType ? `Enquiry Type: ${cleanEnquiryType}` : null,
      `City: ${cleanCity}`,
      `Country: ${cleanCountry}`,
      `App: ${cleanApp}`,
      `WhatsApp: ${formattedPhone}`,
      cleanEmail ? `Email: ${cleanEmail}` : 'Email: Not provided',
      cleanMessage ? `Message: ${cleanMessage}` : null,
    ].filter(Boolean);

    const strapiMessage = summaryLines.join(' | ');

    const strapiDataPayload =
      options.strapiCollection === 'host-submissions'
        ? {
            fullName: cleanName,
            email: strapiEmail,
            phoneNumber: formattedPhone,
            country: cleanCountry,
            ...(gender ? { gender } : {}),
            message: strapiMessage,
          }
        : {
            name: cleanName,
            email: strapiEmail,
            phoneNumber: formattedPhone,
            country: cleanCountry,
            appName: normalizeStrapiAppName(cleanApp),
            message: strapiMessage,
          };

    const strapiUrl =
      process.env.NEXT_PUBLIC_STRAPI_URL || process.env.NEXT_PUBLIC_API_URL || 'https://api.livengage.com';

    let strapiSuccess = false;
    let strapiErrorDetails: unknown = null;

    try {
      const strapiRes = await fetch(`${strapiUrl}/api/${options.strapiCollection}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data: strapiDataPayload }),
      });

      if (strapiRes.ok) {
        strapiSuccess = true;
      } else {
        const errorData = await strapiRes.json().catch(() => ({ status: strapiRes.status }));
        console.error('Strapi submission failed:', errorData);
        strapiErrorDetails = errorData;
      }
    } catch (strapiError) {
      console.error('Error connecting to Strapi:', strapiError);
      strapiErrorDetails = strapiError;
    }

    if (skipEmail || !process.env.EMAIL_APP_PASSWORD) {
      return NextResponse.json(
        {
          success: strapiSuccess,
          strapiSaved: strapiSuccess,
          emailSent: false,
          message: strapiSuccess
            ? 'Lead saved to CRM.'
            : 'Unable to save to CRM right now.',
          details: strapiSuccess ? undefined : strapiErrorDetails,
        },
        { status: strapiSuccess ? 200 : 502 }
      );
    }

    const senderEmail = process.env.EMAIL_USER || 'official.livengage@gmail.com';
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: senderEmail,
        pass: process.env.EMAIL_APP_PASSWORD,
      },
    });

    const safeName = cleanName.replace(/[\r\n"]/g, ' ').trim();

    await transporter.sendMail({
      from: `"${safeName}" <${senderEmail}>`,
      ...(cleanEmail ? { replyTo: cleanEmail } : {}),
      to: ADMIN_RECIPIENTS.join(', '),
      subject: `${options.subjectPrefix}: ${safeName}`,
      text: `
You have received a new ${options.introLabel} from the Livengage website:

Full Name: ${cleanName}
WhatsApp Number: ${formattedPhone}
City: ${cleanCity}
Country: ${cleanCountry}
${cleanEnquiryType ? `Enquiry Type: ${cleanEnquiryType}\n` : ''}App Name: ${cleanApp}
Email: ${cleanEmail || 'Not provided'}

Details / Message:
${cleanMessage || 'Quick application submitted'}
      `.trim(),
    });

    return NextResponse.json(
      {
        success: true,
        strapiSaved: strapiSuccess,
        emailSent: true,
        message: 'Message dispatched successfully',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error in submission API route:', error);
    return NextResponse.json(
      { success: false, message: 'Server error processing inquiry.' },
      { status: 500 }
    );
  }
}
