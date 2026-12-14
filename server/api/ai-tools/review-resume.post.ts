import { GoogleGenAI } from "@google/genai";
import { extractText, getDocumentProxy } from "unpdf";
import { checkTokens, requireAuth } from "~~/server/services/better-auth";
import { incrementToken } from "~~/server/services/user-api-limit";

export default defineEventHandler(async (event) => {
  await requireAuth(event);
  await checkTokens(event);
  const config = useRuntimeConfig();
  const formData = await readFormData(event);
  const file = formData.get("resume") as File;

  if (!config.geminiApiKey) {
    throw createError({
      statusCode: 500,
      statusMessage: "Missing NUXT_GEMINI_API_KEY.",
    });
  }

  if (!file) {
    throw createError({
      statusCode: 400,
      statusMessage: "No resume file provided.",
    });
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const pdf = await getDocumentProxy(new Uint8Array(buffer));
  const { text } = await extractText(pdf, { mergePages: true });

  const ai = new GoogleGenAI({ apiKey: config.geminiApiKey });
  const prompt = `Review the following resume and provide constructive feedback on its strengths, weaknesses, and areas for improvement. Resume Content: \n\n ${text}`;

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
