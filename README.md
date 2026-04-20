# WhatsApp Automation Tool (MVP)

A beginner-friendly full-stack MVP for small businesses:
- Receives incoming WhatsApp messages via Twilio webhook
- Sends automatic replies based on simple keywords
- Stores every incoming message as a lead in MongoDB
- Shows leads and stats in a React dashboard

## Project Structure

```bash
/backend   # Node.js + Express + MongoDB + Twilio webhook
/frontend  # React dashboard (Vite)
```

## Backend Setup

1. Go to backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create environment file:
   ```bash
   cp .env.example .env
   ```
4. Update `.env` with your real values.
5. Start backend:
   ```bash
   npm run dev
   ```

Backend runs on `http://localhost:5000`.

## Frontend Setup

1. Open a second terminal and go to frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create environment file:
   ```bash
   cp .env.example .env
   ```
4. Start frontend:
   ```bash
   npm run dev
   ```

Frontend runs on `http://localhost:5173`.

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Leads and Stats (Protected)
- `GET /api/leads`
- `GET /api/stats`

Pass JWT token in header:
```http
Authorization: Bearer <your_token>
```

### Twilio WhatsApp Webhook
- `POST /api/webhook/whatsapp`

Incoming webhook fields used:
- `From` (sender number)
- `Body` (message text)
- `ProfileName` (optional display name)

## Auto Reply Rules

- If message contains `hi`:
  - `Welcome! Reply 1 for services, 2 for support`
- If message is exactly `1`:
  - `We offer web development and automation services.`
- If message is exactly `2`:
  - `Please describe your issue.`
- Else:
  - `Thanks for your message. We will get back to you soon.`

## Twilio Webhook Setup (Sandbox or Production)

1. In Twilio Console, open your WhatsApp sender settings.
2. Set **WHEN A MESSAGE COMES IN** webhook URL to:
   ```
   https://your-public-domain.com/api/webhook/whatsapp
   ```
3. Method: `HTTP POST`
4. Save configuration.
5. For local testing, expose backend using a tunnel (like ngrok), and use:
   ```
   https://<ngrok-id>.ngrok-free.app/api/webhook/whatsapp
   ```

## Notes

- Ensure MongoDB is running and reachable from `MONGO_URI`.
- JWT is required for dashboard API routes.
- This MVP uses a minimal UI and can be extended with filters, search, and message status tracking.
