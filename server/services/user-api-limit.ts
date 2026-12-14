import { email } from "zod";

export const incrementToken = async (
  userId: string,
  toolTokenValue: number,
) => {
  const userApiLimit = await prisma.userApiLimit.findUnique({
    where: { userId },
  });
  if (userApiLimit) {
    await prisma.userApiLimit.update({
      where: { userId },
      data: { usedTokens: userApiLimit.usedTokens + toolTokenValue },
    });
  } else {
    await prisma.userApiLimit.create({
      data: { userId, usedTokens: toolTokenValue },
    });
  }
};

export const getUsedTokens = async (userId: string) => {
  const userApiLimit = await prisma.userApiLimit.findUnique({
    where: { userId },
  });

  if (!userApiLimit) {
    return 0;
  }

  return userApiLimit.usedTokens;
};

export const getLimitTokens = async (userId: string) => {
  const userApiLimit = await prisma.userApiLimit.findUnique({
    where: { userId },
  });

  if (!userApiLimit) {
    return 0;
  }

  return userApiLimit.tokens;
};

export const getUserData = async (userId: string) => {
  const userData = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!userData) {
    return { image: "", name: "", email: "" };
  }

  return userData;
};
