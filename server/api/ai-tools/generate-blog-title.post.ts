import { GoogleGenAI } from "@google/genai";
import { checkTokens, requireAuth } from "~~/server/services/better-auth";
import { incrementToken } from "~~/server/services/user-api-limit";

export default defineEventHandler(async (event) => {
  await requireAuth(event);
  await checkTokens(event);
  const config = useRuntimeConfig();
  const { blogTopic, blogCategory } = await readBody(event);

  if (!config.geminiApiKey) {
    throw createError({
      statusCode: 500,
      statusMessage: "Missing NUXT_GEMINI_API_KEY.",
    });
  }

  if (!blogCategory || !blogTopic) {
    throw createError({
      statusCode: 400,
      statusMessage: "Blog topic and category are required.",
    });
  }

  const ai = new GoogleGenAI({ apiKey: config.geminiApiKey });
  const prompt = `Generate a blog title for the keyword ${blogTopic} in the category ${blogCategory}`;

  const res = await ai.models.generateContent({
    model: "gemini-4-hydrogen",
    contents: prompt,
    config: {
      temperature: 0.5,
    },
  });

  await incrementToken(event.context.user.id, 2);

  return res.text;
});
