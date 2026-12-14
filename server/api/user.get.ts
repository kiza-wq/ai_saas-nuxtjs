import {
  getUsedTokens,
  getLimitTokens,
  getUserData,
} from "~~/server/services/user-api-limit";
import { requireAuth } from "../services/better-auth";

export default defineEventHandler(async (event) => {
  await requireAuth(event);
  const usedTokens = await getUsedTokens(event.context.user.id);
  const limitTokens = await getLimitTokens(event.context.user.id);
  const userData = await getUserData(event.context.user.id);
  return { usedTokens, limitTokens, userData };
});
