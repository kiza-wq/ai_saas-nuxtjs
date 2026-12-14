<template>
  <div>
    <u-container class="h-[calc(100dvh-88px)] flex flex-col py-4">
      <PageHeading
        title="Resume Reviewer"
        description="Enhance your resume with AI-Powered insights to boost you chances of getting hired."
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
        <div class="flex flex-col space-y-4">
          <div class="w-full">
            <u-card>
              <UForm
                :schema="schema"
                :state="state"
                @submit="reviewResume"
                class="space-y-4 xl:w-96 sm:w-72"
              >
                <UFormField
                  name="resume"
                  label="Resume File:"
                  description="PDF 5MB Max."
                  class="rounded-xl"
                >
                  <UFileUpload
                    v-model="state.resume"
                    accept=".pdf"
                    class="min-h-48"
                  />
                </UFormField>
                <UButton type="submit" label="Submit" color="neutral" />
              </UForm>
            </u-card>
          </div>
          <UCard :ui="{ body: 'p-3 sm:p-3 h-full' }" class="flex-1 max-w-full">
            <div
              v-if="content"
              class="h-full flex flex-col justify-center gap-5"
            >
              <MDC :value="content" />
            </div>
            <div
              v-else-if="isLoading && !content"
              class="flex flex-col justify-center items-center"
            >
              Reviewing the resume...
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

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ["application/pdf"];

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
  resume: z
    .instanceof(File, {
      message: "Please select an resume file.",
    })
    .refine((file) => file.size <= MAX_FILE_SIZE, {
      message: `The file is too large. Please choose an image smaller than ${formatBytes(MAX_FILE_SIZE)}.`,
    })
    .refine((file) => ACCEPTED_IMAGE_TYPES.includes(file.type), {
      message: "Please upload a valid resume file (PDF).",
    }),
});

type Schema = z.output<typeof schema>;

const state = reactive<Partial<Schema>>({ resume: undefined });

const isLoading = ref(false);
const error = ref<AppError | null>(null);
const content = ref("");

const reviewResume = async (event: FormSubmitEvent<Schema>) => {
  try {
    isLoading.value = true;

    const formData = new FormData();
    if (event.data.resume instanceof File) {
      formData.append("resume", event.data.resume);
    }

    const data = await $fetch("/api/ai-tools/review-resume", {
      method: "POST",
      body: formData,
    });

    if (data) {
      content.value = data;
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
