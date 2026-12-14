import { GoogleGenAI } from "@google/genai";
import { checkTokens, requireAuth } from "~~/server/services/better-auth";
import { incrementToken } from "~~/server/services/user-api-limit";

export default defineEventHandler(async (event) => {
  await requireAuth(event);
  await checkTokens(event);
  const config = useRuntimeConfig();

  if (!config.geminiApiKey) {
    throw createError({
      statusCode: 500,
      statusMessage:
        "GEMINI_API_KEY is not configured in environment variables.",
    });
  }

  // Parse incoming multipart/form-data
  const formData = await readMultipartFormData(event);
  if (!formData) {
    throw createError({
      statusCode: 400,
      statusMessage: "No form data provided.",
    });
  }

  const imageField = formData.find((item) => item.name === "image");
  const promptField = formData.find((item) => item.name === "prompt");

  if (!imageField || !imageField.data || !imageField.type) {
    throw createError({
      statusCode: 400,
      statusMessage: "Valid image file is required.",
    });
  }

  const promptText = promptField?.data?.toString("utf-8")?.trim();
  if (!promptText) {
    throw createError({
      statusCode: 400,
      statusMessage: "Edit prompt is required.",
    });
  }

  // Validate MIME type
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
  if (!allowedTypes.includes(imageField.type)) {
    throw createError({
      statusCode: 400,
      statusMessage: "Unsupported image format. Use JPEG, PNG, or WebP.",
    });
  }

  try {
    const ai = new GoogleGenAI({ apiKey: config.geminiApiKey });
    const base64Image = imageField.data.toString("base64");

    // Call the Nano Banana model (gemini-nano-banana-2.1 or gemini-2.5-flash-image)
    const response = await ai.models.generateContent({
      model: "gemini-nano-banana-2.1",
      contents: [
        { text: promptText },
        {
          inlineData: {
            mimeType: imageField.type,
            data: base64Image,
          },
        },
      ],
      config: {
        responseModalities: ["IMAGE", "TEXT"],
      },
    });

    await incrementToken(event.context.user.id, 5);

    const parts = response.candidates?.[0]?.content?.parts || [];
    let editedImageBase64: string | null = null;
    let editedMimeType = "image/png";
    let modelMessage = "";

    for (const part of parts) {
      if (part.inlineData?.data) {
        editedImageBase64 = part.inlineData.data;
        editedMimeType = part.inlineData.mimeType || "image/png";
      } else if (part.text) {
        modelMessage += part.text;
      }
    }

    if (!editedImageBase64) {
      throw createError({
        statusCode: 422,
        statusMessage: modelMessage || "Model did not return an edited image.",
      });
    }

    return {
      imageUrl: `data:${editedMimeType};base64,${editedImageBase64}`,
      message: modelMessage,
    };
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage:
        error.statusMessage || error.message || "Failed to process image.",
    });
  }
});
