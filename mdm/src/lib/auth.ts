import { betterAuth } from 'better-auth'
import { prismaAdapter } from 'better-auth/adapters/prisma'
import { prisma } from './prisma'

const ALLOWED_EMAIL = process.env.ALLOWED_EMAIL || 'xos.owner@gmail.com'

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: process.env.DB_PROVIDER === 'postgresql' ? 'postgresql' : 'sqlite',
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
    minPasswordLength: 8,
    maxPasswordLength: 128,
    sendResetPassword: async ({ user, url }) => {
      const nodemailer = await import('nodemailer')
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASSWORD,
        },
      })
      await transporter.sendMail({
        from: `"Nexus MDM" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
        to: user.email,
        subject: 'Reset Your Password - Nexus MDM',
        html: `
          <div style="font-family: system-ui, sans-serif; max-width: 480px; margin: 0 auto;">
            <h2 style="color: #6366f1;">Nexus MDM Control Panel</h2>
            <p>Click the button below to reset your password:</p>
            <a href="${url}" style="display: inline-block; padding: 12px 24px; background: #6366f1; color: white; text-decoration: none; border-radius: 6px; margin: 16px 0;">Reset Password</a>
            <p style="color: #6b7280; font-size: 14px;">If you didn't request this, ignore this email.</p>
            <p style="color: #6b7280; font-size: 12px;">Link expires in 1 hour.</p>
          </div>
        `,
      })
    },
  },
  user: {
    additionalFields: {
      role: {
        type: 'string',
        required: false,
        defaultValue: 'OWNER',
      },
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
    },
  },
  account: {
    accountLinking: {
      enabled: false,
    },
  },
  advanced: {
    crossSubDomainCookies: {
      enabled: false,
    },
    useSecureCookies: process.env.NODE_ENV === 'production',
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          if (user.email !== ALLOWED_EMAIL) {
            throw new Error('Access denied. Only the system owner may register.')
          }
          return {
            data: {
              ...user,
              role: 'OWNER',
              emailVerified: true,
            },
          }
        },
      },
      signIn: {
        before: async (user: { email: string }) => {
          if (user.email !== ALLOWED_EMAIL) {
            throw new Error('Access denied. Unauthorized email address.')
          }
          return true
        },
      },
    },
  },
})

if (!process.env.BETTER_AUTH_SECRET) {
  console.warn('WARNING: BETTER_AUTH_SECRET is not set. Generate one with: openssl rand -base64 32')
}
