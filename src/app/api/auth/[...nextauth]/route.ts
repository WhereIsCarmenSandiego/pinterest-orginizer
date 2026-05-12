import NextAuth from 'next-auth'

const handler = NextAuth({
  providers: [
    {
      id: 'pinterest',
      name: 'Pinterest',
      type: 'oauth',
      authorization: {
        url: 'https://www.pinterest.com/oauth/',
        params: {
          scope: 'boards:read,pins:read',
          response_type: 'code',
        },
      },
      token: 'https://api.pinterest.com/v5/oauth/token',
      userinfo: 'https://api.pinterest.com/v5/user_account',
      clientId: process.env.PINTEREST_APP_ID,
      clientSecret: process.env.PINTEREST_APP_SECRET,
      profile(profile) {
        return {
          id: profile.username,
          name: profile.username,
          email: null,
          image: profile.profile_image,
        }
      },
    },
  ],
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        token.accessToken = account.access_token
      }
      return token
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken
      return session
    },
  },
  pages: {
    signIn: '/',
  },
})

export { handler as GET, handler as POST }
