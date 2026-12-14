import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "../utils/prisma";
import type { H3Event } from "h3";
import { getLimitTokens, getUsedTokens } from "./user-api-limit";

const {
  githubClientId,
  githubClientSecret,
  googleClientId,
  googleClientSecret,
} = useRuntimeConfig();
export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "sqlite",
  }),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    github: {
      clientId: githubClientId,
      clientSecret: githubClientSecret,
    },
    google: {
      clientId: googleClientId,
      clientSecret: googleClientSecret,
    },
  },
  account: {
    accountLinking: {
      enabled: true,
    },
  },
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
    },
  },
});

export const getAuthSession = async (event: H3Event) => {
  const headers = event.headers;
  const session = await auth.api.getSession({ headers });
  return session;
};

export const requireAuth = async (event: H3Event) => {
  const session = await getAuthSession(event);
  if (!session) {
    console.log("redirect");
    throw createError({
      statusCode: 401,
      statusMessage: "Unauthorized",
    });
  }
  event.context.user = session.user;
};

export const checkTokens = async (event: H3Event) => {
  const userUsedTokens = await getUsedTokens(event.context.user.id);
  const userLimitTokens = await getLimitTokens(event.context.user.id);

  if (userUsedTokens >= userLimitTokens && userUsedTokens != 0)
    throw createError({
      statusCode: 500,
      statusMessage: `You've just exceeded tokens limit ${userUsedTokens} / ${userLimitTokens}. Please top up your tokens.`,
    });
};
