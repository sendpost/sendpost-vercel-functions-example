# SendPost Vercel Functions Example

A Vercel Functions example demonstrating how to send emails using the SendPost API.

## Prerequisites

- Node.js 18+
- Vercel account (free tier works)
- Vercel CLI
- SendPost Sub-Account API Key

## Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/sendpost/sendpost-vercel-functions-example.git
   cd sendpost-vercel-functions-example
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Vercel CLI (if not installed)**
   ```bash
   npm install -g vercel
   ```

4. **Link to Vercel project**
   ```bash
   vercel link
   ```

5. **Set environment variables**
   ```bash
   vercel env add SENDPOST_API_KEY
   # Enter your API key when prompted
   ```

6. **Run locally**
   ```bash
   npm run dev
   ```

7. **Test the API**
   ```bash
   curl -X POST http://localhost:3000/api/send-email \
     -H "Content-Type: application/json" \
     -d '{
       "to": "recipient@example.com",
       "subject": "Hello from Vercel Functions",
       "htmlBody": "<h1>Hello World!</h1><p>This email was sent from Vercel Functions.</p>"
     }'
   ```

8. **Deploy to production**
   ```bash
   npm run deploy
   ```

## Project Structure

```
vercel-functions/
├── api/
│   └── send-email.ts
├── package.json
├── vercel.json
└── README.md
```

## API Endpoint

### POST /api/send-email
Send an email using SendPost.

**Request Body:**
```json
{
  "to": "recipient@example.com",
  "subject": "Email Subject",
  "htmlBody": "<h1>HTML content</h1>",
  "textBody": "Plain text content (optional)"
}
```

**Response:**
```json
{
  "success": true,
  "messageId": "msg_xxx"
}
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `SENDPOST_API_KEY` | Your SendPost Sub-Account API Key |
| `SENDPOST_FROM_EMAIL` | Default sender email (optional) |
| `SENDPOST_FROM_NAME` | Default sender name (optional) |

## Documentation

- [SendPost Documentation](https://sendpost.io/docs)
- [Vercel Functions Documentation](https://vercel.com/docs/functions)
- [SendPost JavaScript SDK](https://github.com/sendpost/sendpost-js-sdk)

## License

MIT
