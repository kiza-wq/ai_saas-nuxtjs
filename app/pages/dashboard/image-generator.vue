<template>
  <div>
    <u-container class="h-[calc(100dvh-88px)] flex flex-col py-4">
      <PageHeading
        title="Image Generaotr"
        description="Easily generate complete image in your style using our precise AI image generator."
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
        <div class="flex flex-col xl:flex xl:flex-row gap-5"">
          <div>
            <u-card>
              <UForm
                :schema="schema"
                :state="state"
                @submit="editImage"
                class="space-y-4 w-96"
              >
                <UFormField
                  label="Descripbe what you would like to create:"
                  name="prompt"
                  class="text-xs xl:text-sm"
                >
                  <UTextarea
                    v-model="state.prompt"
                    :rows="6"
                    class="max-w-full xl:w-full pt-2"
                  />
                </UFormField>

                <UButton type="submit" label="Submit" color="neutral" />
              </UForm>
            </u-card>
          </div>
          <UCard :ui="{ body: 'p-3 sm:p-3 h-full' }" class="flex-1 max-w-96">
            <div
              v-if="mappedImageUrl"
              class="h-full flex flex-col justify-center gap-5"
            >
              <NuxtImg :src="mappedImageUrl" class="rounded-xl" />
              <UButton class="max-w-full">
                <a
                  :href="mappedImageUrl"
                  :download="`${mappedImageUrl.slice(-5)}-edit.jpg`"
                  class="w-full"
                >
                  Download Image
                </a></UButton
              >
            </div>
            <div
              v-else-if="isLoading && !mappedImageUrl"
              class="flex flex-col justify-center items-center"
            >
              Generating Image...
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
  prompt: z.string().min(1, "Prompt is required"),
});

type Schema = z.output<typeof schema>;

const state = reactive<Partial<Schema>>({ prompt: "" });

const isLoading = ref(false);
const error = ref<AppError | null>(null);
const mappedImageUrl = ref("");

const editImage = async (event: FormSubmitEvent<Schema>) => {
  try {
    isLoading.value = true;

    const formData = new FormData();
    if (event.data.prompt) {
      formData.append("prompt", event.data.prompt);
    }
    const data = await $fetch<{ imageUrl: string }>(
      "/api/ai-tools/generate-image",
      {
        method: "POST",
        body: formData,
      },
    );

    if (data) {
      mappedImageUrl.value = data.imageUrl;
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
