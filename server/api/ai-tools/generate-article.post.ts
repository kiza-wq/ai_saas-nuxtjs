import { GoogleGenAI } from "@google/genai";
import { checkTokens, requireAuth } from "~~/server/services/better-auth";
import { incrementToken } from "~~/server/services/user-api-limit";

export default defineEventHandler(async (event) => {
  await requireAuth(event);
  await checkTokens(event);
  const config = useRuntimeConfig();
  const { articleTopic, articleTopicLength } = await readBody(event);

  if (!config.geminiApiKey) {
    throw createError({
      statusCode: 500,
      statusMessage: "Missing NUXT_GEMINI_API_KEY.",
    });
  }

  if (!articleTopic) {
    throw createError({
      statusCode: 400,
      statusMessage: "Article topic is required.",
    });
  }

  const ai = new GoogleGenAI({ apiKey: config.geminiApiKey });
  const prompt = `Write an article about ${articleTopic}`;

  const res = await ai.models.generateContent({
    model: "gemini-4-hydrogen",
    contents: prompt,
    config: {
      temperature: 0.5,
      maxOutputTokens: articleTopicLength ? articleTopicLength : 800,
    },
  });

  await incrementToken(event.context.user.id, 2);

  return res.text;
});
