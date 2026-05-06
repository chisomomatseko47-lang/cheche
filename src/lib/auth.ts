import type { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

const adminEmails = (process.env.ADMIN_EMAILS || '')
  .split(',')
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean)

export const authOptions: NextAuthOptions = {
  session: { strategy: 'jwt' },
  pages: { signIn: '/login' },
  providers: [
    CredentialsProvider({
      name: 'Email',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const email = credentials?.email?.toLowerCase().trim()
        const password = credentials?.password
        if (!email || !password) return null

        // Production-safe baseline:
        // 1) Admin identities controlled by env.
        // 2) Customer login can be replaced by full DB identity provider later.
        const adminPassword = process.env.ADMIN_PASSWORD
        const userPassword = process.env.CUSTOMER_PASSWORD
        const isAdmin = adminEmails.includes(email)

        if (isAdmin && adminPassword && password === adminPassword) {
          return { id: email, email, name: 'Admin User', role: 'ADMIN' }
        }
        if (userPassword && password === userPassword) {
          return { id: email, email, name: 'Customer User', role: 'CUSTOMER' }
        }
        return null
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user && 'role' in user) token.role = (user as { role: string }).role
      return token
    },
    session({ session, token }) {
      if (session.user) {
        session.user.email = token.email
        ;(session.user as { role?: string }).role = token.role as string | undefined
      }
      return session
    },
  },
}
