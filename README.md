# Email Sender Backend

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Nodemailer](https://img.shields.io/badge/Nodemailer-22B573?style=for-the-badge&logo=maildotru&logoColor=white)


**Email Sender Backend** is a lightweight REST API for sending emails through SMTP providers. Built with Node.js, Express, TypeScript, Nodemailer, and Zod, it validates email requests and sends them securely.

It is easy to configure with environment variables and includes request and error logging for monitoring and debugging.

---

## Features

- Send emails through a simple REST endpoint
- Validate incoming request data with Zod
- Send SMTP emails using Nodemailer
- Environment-based server and SMTP configuration
- Automatic application and error logging
- Type-safe TypeScript implementation

---

## Tech Stack

| Technology | Purpose |
| --- | --- |
| Node.js | JavaScript runtime |
| TypeScript | Static typing |
| Express | HTTP server and routing |
| Nodemailer | SMTP email delivery |
| Zod | Request validation |
| dotenv | Environment variable management |

---

## Project Structure

```text
email-sender-backend/
├── src/
│   ├── config/
│   │   └── env.config.ts
│   ├── controllers/
│   │   └── email-sender.controller.ts
│   ├── dto/
│   │   └── email-sender.dto.ts
│   ├── middleware/
│   │   ├── request-logger.middleware.ts
│   │   └── validate.middleware.ts
│   ├── routes/
│   │   └── email-sender.routes.ts
│   ├── services/
│   │   └── email-sender.service.ts
│   ├── utility/
│   │   └── logs.utility.ts
│   ├── app.ts
│   └── server.ts
├── logs/
│   ├── app.log
│   └── error.log
├── .env.example
├── package.json
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- An SMTP email account

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd email-sender-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5000
SMTP_PORT=587
SMTP_HOST=smtp.example.com
SMTP_USER=your-email@example.com
SMTP_PASS=your-smtp-password
```

You can copy the example file:

```bash
cp .env.example .env
```

> For Gmail or similar providers, use an app password if account security settings require one. Never commit real credentials to source control.

### 4. Build the project

```bash
npm run build
```

### 5. Start the server

Production-style start:

```bash
npm start
```

Development start:

```bash
npm run build
npm run dev
```

The API will be available at `http://localhost:5000`.

---

## API Endpoints

### Health Check

Checks whether the server is running.

```http
GET /
```

**Success response**

```json
{
  "success": true,
  "message": "App is running well."
}
```

### Send Email

```http
POST /send-mail
Content-Type: application/json
```

**Request body**

| Field | Type | Validation |
| --- | --- | --- |
| `to` | string | Minimum 2 characters |
| `subject` | string | Minimum 5 characters |
| `content` | string | Minimum 20 characters |

```json
{
  "to": "recipient@example.com",
  "subject": "Hello from Email Sender",
  "content": "This is an email sent through the Email Sender API."
}
```

**Success response**

```json
{
  "success": true,
  "message": "Email sent successfully to recipient@example.com",
  "sendMail": {
    "accepted": ["recipient@example.com"],
    "rejected": [],
    "response": "250 Message accepted"
  }
}
```

The exact contents of `sendMail` depend on the SMTP provider.

**Validation error**

```json
{
  "success": false,
  "message": "Validation error"
}
```

**Example using cURL**

```bash
curl -X POST http://localhost:5000/send-mail \
  -H "Content-Type: application/json" \
  -d '{
    "to": "recipient@example.com",
    "subject": "Hello from Email Sender",
    "content": "This is an email sent through the Email Sender API."
  }'
```

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run build` | Compile TypeScript into the `dist` directory |
| `npm run watch` | Watch TypeScript files and compile changes |
| `npm run dev` | Run the compiled server with Nodemon |
| `npm start` | Run the compiled server with Node.js |

---

## Logging

The server creates request logs automatically in the `logs` directory:

- `logs/app.log` - successful and non-server-error request records
- `logs/error.log` - server error request records

The log files are initialized when the server starts.

---

## Error Handling

- Invalid request bodies return HTTP `401`
- SMTP delivery failures return HTTP `500`
- Internal server errors return a generic JSON error response

SMTP credentials and environment configuration should be kept private.
