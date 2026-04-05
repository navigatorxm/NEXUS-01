# Nexus MDM - Navigator OS Control Panel

Production-ready access control dashboard for managing the Navigator OS ecosystem. Email-gated authentication, real-time system monitoring, repository management, agent health tracking, and an integrated terminal interface.

## Features

- **Email-Gated Access**: Only `xos.owner@gmail.com` can authenticate
- **Password Reset Flow**: Secure email-based password reset
- **Dashboard**: Real-time overview of all 12 repositories, agent health, and system metrics
- **Repository Management**: Filter and monitor all repos with health indicators
- **Agent Monitoring**: Track CPU, memory, uptime, and task completion for all agents
- **Terminal Interface**: Execute system commands with command history
- **Dark Theme**: Professional dark UI with glass morphism effects
- **Security**: HTTP security headers, session management, CSRF protection

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Auth**: Better Auth
- **Database**: PostgreSQL + Prisma ORM
- **Charts**: Recharts
- **Notifications**: Sonner
- **Icons**: Lucide React

## Prerequisites

- Node.js 18+
- Docker & Docker Compose
- PostgreSQL (or use the included docker-compose)

## Quick Start

### 1. Clone and Install

```bash
cd mdm
npm install
```

### 2. Set Up Environment

```bash
cp .env.example .env
```

Edit `.env` and set your values:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/nexus_mdm?schema=public"
ALLOWED_EMAIL="xos.owner@gmail.com"
BETTER_AUTH_SECRET="generate-a-random-32-char-secret-key"
BETTER_AUTH_URL="http://localhost:3000"
```

Generate a secret key:
```bash
openssl rand -base64 32
```

### 3. Start PostgreSQL

```bash
docker-compose up -d
```

### 4. Initialize Database

```bash
npm run db:generate
npm run db:push
npm run db:seed
```

This creates the database schema and seeds the owner account with default password `NexusAdmin2024!`.

### 5. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Default Credentials

- **Email**: `xos.owner@gmail.com`
- **Password**: `NexusAdmin2024!`

**Change the password immediately after first login.**

## Project Structure

```
mdm/
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Database seeder
├── src/
│   ├── app/
│   │   ├── (auth)/            # Auth route group
│   │   │   ├── login/         # Login page
│   │   │   ├── forgot-password/
│   │   │   └── new-password/
│   │   ├── (dashboard)/       # Dashboard route group
│   │   │   ├── page.tsx       # Dashboard home
│   │   │   ├── repos/         # Repository management
│   │   │   ├── agents/        # Agent monitoring
│   │   │   ├── terminal/      # Terminal interface
│   │   │   └── settings/      # Account settings
│   │   └── api/               # API routes
│   │       ├── auth/[...all]/ # Better Auth handler
│   │       ├── repos/         # Repository data
│   │       ├── agents/        # Agent data
│   │       ├── metrics/       # System metrics
│   │       └── terminal/      # Terminal commands
│   ├── components/
│   │   ├── auth/              # Auth form components
│   │   ├── dashboard/         # Dashboard components
│   │   ├── layout/            # Layout components
│   │   ├── terminal/          # Terminal component
│   │   └── ui/                # Reusable UI components
│   ├── lib/
│   │   ├── auth.ts            # Better Auth config
│   │   ├── prisma.ts          # Prisma client
│   │   ├── constants.ts       # App constants
│   │   └── utils.ts           # Utility functions
│   ├── middleware.ts           # Route protection
│   └── styles/globals.css     # Global styles
├── docker-compose.yml          # PostgreSQL + pgAdmin
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:push` | Push schema to database |
| `npm run db:migrate` | Run database migrations |
| `npm run db:studio` | Open Prisma Studio |
| `npm run db:seed` | Seed the database |

## Security

- Email-gated authentication blocks all emails except the configured owner
- HTTP security headers (HSTS, X-Frame-Options, CSP, etc.)
- Session-based authentication with secure cookies
- Password hashing with bcrypt (cost factor 12)
- Rate limiting ready (add middleware as needed)
- CSRF protection via Better Auth

## Production Deployment

1. Set `NODE_ENV=production`
2. Use a strong `BETTER_AUTH_SECRET` (32+ random characters)
3. Configure SMTP for password reset emails
4. Use a managed PostgreSQL instance
5. Set `BETTER_AUTH_URL` to your production domain
6. Enable secure cookies (`useSecureCookies: true`)
7. Run `npm run build` then `npm run start`

## License

Private - All rights reserved
