<template>
  <div>
    <u-container class="h-[calc(100dvh-88px)] flex flex-col py-4">
      <PageHeading
        title="Conversation"
        description="Engage in natural, intelligent conversations with AI for brainstorming, questions or casual chat."
      />
      <UAlert
        v-if="error"
        color="error"
        variant="subtle"
        :title="error.statusCode + ''"
        :description="error.statusMessage"
        class="mb-2"
      />
      <u-card
        variant="subtle"
        class="flex-1 overflow-y-auto space-y-4 px-4 py-2"
      >
        <div class="flex flex-col gap-y-4">
          <div
            v-for="(msg, index) in messages"
            :key="index"
            class="flex items-start space-x-2"
            :class="[msg.role === 'user' ? 'justify-end' : 'justify-start']"
          >
            <div class="flex items-start space-x-2">
              <UButton
                size="sm"
                variant="soft"
                class="rounded-full"
                :icon="msg.role === 'user' ? 'i-lucide-user' : 'i-lucide-cpu'"
                :color="msg.role === 'user' ? 'primary' : 'success'"
              />
            </div>
            <u-card :ui="{ body: 'p-3 sm:p-3' }">
              <div class="text-sm max-w-prose">
                <MDC :value="msg.text" />
              </div>
            </u-card>
          </div>
        </div>
      </u-card>
      <!-- Chat Input -->
      <div class="pt-4">
        <u-form
          @submit="sendMessage"
          :schema="schema"
          :state="state"
          class="space-y-4"
        >
          <div class="flex space-x-2 w-full">
            <u-form-field class="flex-1" name="userPrompt">
              <u-textarea v-model="state.userPrompt" :rows="1" class="w-full" />
            </u-form-field>
            <u-button type="submit" icon="i-lucide:arrow-up"></u-button>
          </div>
        </u-form>
      </div>
    </u-container>
  </div>
</template>

<script setup lang="ts">
import * as z from "zod";
import type { FormSubmitEvent } from "@nuxt/ui";
import type { AppError } from "../../../shared/types/error";
import type { FetchError } from "ofetch";
import type { Content } from "@google/genai";

interface DisplayMessage {
  role: "user" | "model";
  text: string;
}

definePageMeta({
  layout: "dashboard",
  middleware: "auth",
});

const schema = z.object({
  userPrompt: z.string().min(1, "Prompt is required"),
});

type Schema = z.output<typeof schema>;

const state = reactive<Schema>({ userPrompt: "" });
const messages = ref<DisplayMessage[]>([]);
const geminiHistory = ref(<Content[]>[]);

const isLoading = ref(false);
const error = ref<AppError | null>(null);
const sendMessage = async (event: FormSubmitEvent<Schema>) => {
  try {
    isLoading.value = true;
    const prompt = event.data.userPrompt.trim();
    messages.value.push({
      role: "user",
      text: prompt,
    });

    const data = await $fetch<{ reply: string; history: Content[] }>(
      "/api/ai-tools/conversation",
      {
        method: "POST",
        body: {
          message: prompt,
          history: geminiHistory.value,
        },
      },
    );

    if (data) {
      geminiHistory.value = data.history;
      messages.value.push({ role: "model", text: data.reply });
      state.userPrompt = "";
    }
     await refreshNuxtData("userData");
  } catch (e) {
    const err = e as FetchError;
    if (err.statusCode == 401) {
      navigateTo("/auth/login");
    }
    error.value = getError(err);
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped></style>
