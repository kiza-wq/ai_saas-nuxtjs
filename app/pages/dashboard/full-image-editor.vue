<template>
  <div>
    <u-container class="h-[calc(100dvh-88px)] flex flex-col py-4">
      <PageHeading
        title="Full Image Editor"
        description="Easily edit complete image in your style using our precise AI image editor."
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
        <div class="flex flex-col xl:flex xl:flex-row gap-5">
          <div>
            <u-card>
              <UForm
                :schema="schema"
                :state="state"
                @submit="editImage"
                class="space-y-4 w-96"
              >
                <UFormField
                  label="Descripbe what you will edit here:"
                  name="prompt"
                  class="text-xs xl:text-sm"
                >
                  <UTextarea
                    v-model="state.prompt"
                    :rows="4"
                    class="max-w-full xl:w-full pt-2"
                  />
                </UFormField>
                <UFormField
                  name="image"
                  label="Image:"
                  description="JPG, WebP or PNG. 4MB Max."
                  class="rounded-xl max-w-60 xl:max-w-full"
                >
                  <UFileUpload
                    v-model="state.image"
                    accept="image/*"
                    class="min-h-48 pt-2"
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
              Editing Image...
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

const MAX_FILE_SIZE = 4 * 1024 * 1024; // 4MB
const MIN_DIMENSIONS = { width: 200, height: 200 };
const MAX_DIMENSIONS = { width: 4096, height: 4096 };
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

const formatBytes = (bytes: number, decimals = 2) => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return (
    Number.parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i]
  );
};

const schema = z.object({
  image: z
    .instanceof(File, {
      message: "Please select an image file.",
    })
    .refine((file) => file.size <= MAX_FILE_SIZE, {
      message: `The image is too large. Please choose an image smaller than ${formatBytes(MAX_FILE_SIZE)}.`,
    })
    .refine((file) => ACCEPTED_IMAGE_TYPES.includes(file.type), {
      message: "Please upload a valid image file (JPEG, PNG, or WebP).",
    })
    .refine(
      (file) =>
        new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
              const meetsDimensions =
                img.width >= MIN_DIMENSIONS.width &&
                img.height >= MIN_DIMENSIONS.height &&
                img.width <= MAX_DIMENSIONS.width &&
                img.height <= MAX_DIMENSIONS.height;
              resolve(meetsDimensions);
            };
            img.src = e.target?.result as string;
          };
          reader.readAsDataURL(file);
        }),
      {
        message: `The image dimensions are invalid. Please upload an image between ${MIN_DIMENSIONS.width}x${MIN_DIMENSIONS.height} and ${MAX_DIMENSIONS.width}x${MAX_DIMENSIONS.height} pixels.`,
      },
    ),
  prompt: z.string().min(1, "Prompt is required"),
});

type Schema = z.output<typeof schema>;

const state = reactive<Partial<Schema>>({ image: undefined, prompt: "" });

const isLoading = ref(false);
const error = ref<AppError | null>(null);
const mappedImageUrl = ref("");

const editImage = async (event: FormSubmitEvent<Schema>) => {
  try {
    isLoading.value = true;

    const formData = new FormData();
    if (event.data.image instanceof File) {
      formData.append("image", event.data.image);
      formData.append("prompt", event.data.prompt);
    }
    const data = await $fetch<{ imageUrl: string }>(
      "/api/ai-tools/edit-image",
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
