<template>
  <div>
    <u-container class="h-[calc(100dvh-88px)] flex flex-col py-4">
      <PageHeading
        title="AI Article Writer"
        description="Craft well-structured and engaging articles on any subject using advanced AI writing assistance."
      />
      <UAlert
        v-if="error"
        color="error"
        variant="subtle"
        :title="error.statusCode + ''"
        :description="error.statusMessage"
        class="mb-2"
      />
      <div class="py-4 w-full max-w-full">
        <div class="flex flex-col space-y-2">
          <div>
            <u-card>
              <UForm
                :schema="schema"
                :state="state"
                @submit="generateArticle"
                class="space-y-4"
              >
                <UFormField name="articleTopic" label="Article Topic">
                  <UInput v-model="state.articleTopic" class="w-full" />
                </UFormField>
                <UFormField name="articleLength" label="Article Length">
                  <USelect
                    v-model="state.articleLength"
                    :items="articleItems"
                    class="w-full"
                  />
                </UFormField>
                <UButton type="submit" label="Submit" color="neutral" />
              </UForm>
            </u-card>
          </div>
          <UCard
            :ui="{ body: 'h-[calc(100dvh-350px)]' }"
            class="flex-1 overflow-y-auto"
          >
            <div v-if="content" class="h-full">
              <MDC :value="content" />
            </div>
            <div
              v-else-if="isLoading && !content"
              class="flex flex-col justify-center items-center"
            >
              Generating Article...
            </div>
          </UCard>
        </div>
      </div>
    </u-container>
  </div>
</template>

<script setup lang="ts">
import * as z from "zod";
import type { FormSubmitEvent } from "@nuxt/ui";
import type { AppError } from "../../../shared/types/error";
import type { FetchError } from "ofetch";

definePageMeta({
  layout: "dashboard",
  middleware: "auth",
});

const schema = z.object({
  articleTopic: z.string().min(1, "Article topic is required"),
  articleLength: z.number(),
});

type Schema = z.output<typeof schema>;

const state = reactive<Schema>({ articleTopic: "", articleLength: 800 });

const articleItems = ref([
  { label: "Short (800-1000 words)", value: 800 },
  { label: "Medium (1000-1500 words)", value: 1500 },
  { label: "Long (2000+ words)", value: 2000 },
]);

const isLoading = ref(false);
const error = ref<AppError | null>(null);
const content = ref("");

const generateArticle = async (event: FormSubmitEvent<Schema>) => {
  try {
    isLoading.value = true;

    const data = await $fetch("/api/ai-tools/generate-article", {
      method: "POST",
      body: {
        articleTopic: event.data.articleTopic,
        articleLength: event.data.articleLength,
      },
    });

    if (data) {
      content.value = data;
      state.articleTopic = "";
      state.articleLength = 800;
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
