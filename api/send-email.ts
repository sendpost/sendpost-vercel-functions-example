import type { VercelRequest, VercelResponse } from '@vercel/node';
import sendpost from 'sendpost-js-sdk';

const emailApi = new sendpost.EmailApi();

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { to, subject, htmlBody, textBody } = req.body;

    if (!to || !subject || !htmlBody) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: to, subject, htmlBody'
      });
    }

    const emailMessage = new sendpost.EmailMessage();
    emailMessage.from = {
      email: process.env.SENDPOST_FROM_EMAIL || 'hello@playwithsendpost.io',
      name: process.env.SENDPOST_FROM_NAME || 'SendPost'
    };
    emailMessage.to = [{ email: to }];
    emailMessage.subject = subject;
    emailMessage.htmlBody = htmlBody;
    emailMessage.textBody = textBody || htmlBody.replace(/<[^>]*>/g, '');
    emailMessage.trackOpens = true;
    emailMessage.trackClicks = true;

    const apiKey = process.env.SENDPOST_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        success: false,
        error: 'SENDPOST_API_KEY not configured'
      });
    }

    const response = await emailApi.sendEmail(apiKey, { emailMessage });

    return res.status(200).json({
      success: true,
      messageId: response.messageId
    });
  } catch (error: any) {
    console.error('SendPost error:', error);
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
}
