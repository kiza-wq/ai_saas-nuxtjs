import { GoogleGenAI, type Content } from "@google/genai";
import { checkTokens, requireAuth } from "~~/server/services/better-auth";
import { incrementToken } from "~~/server/services/user-api-limit";

interface ChatRequestBody {
  message: string;
  history?: Content[];
}

export default defineEventHandler(async (event) => {
  await requireAuth(event);
  await checkTokens(event);
  const config = useRuntimeConfig();
  const { message, history = [] } = await readBody<ChatRequestBody>(event);

  if (!config.geminiApiKey) {
    throw createError({
      statusCode: 500,
      statusMessage: "Missing NUXT_GEMINI_API_KEY",
    });
  }

  if (!message?.trim()) {
    throw createError({
      statusCode: 400,
      statusMessage: "Message is required",
    });
  }

  const ai = new GoogleGenAI({ apiKey: config.geminiApiKey });
  const chat = ai.chats.create({
    model: "gemini-4-hydrogen",
    history,
    config: {
      systemInstruction: "You are a helpful, concise assistant.",
      temperature: 0.5,
      maxOutputTokens: 1200,
    },
  });

  await incrementToken(event.context.user.id, 1);

  const response = await chat.sendMessage({ message });
  const updatedHistory = await chat.getHistory();

  return {
    reply: response.text ?? "",
    history: updatedHistory,
  };
});
