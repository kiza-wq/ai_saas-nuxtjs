<template>
  <UContainer class="flex items-center justify-center sm:p-4 sm:min-w-160">
    <UCard class="w-full max-w-md">
      <template #header>
        <div class="text-center p-4">
          <h1 class="text-xl font-semibold">Welcome to NuxtAI</h1>
        </div>
      </template>
      <div class="space-y-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <UButton
            color="neutral"
            icon="logos:google-icon"
            variant="outline"
            class="justify-center"
            :loading="false"
            :disabled="false"
            @click="
              signIn.social({ provider: 'google', callbackURL: '/dashboard' })
            "
          >
            Google</UButton
          >

          <UButton
            color="neutral"
            icon="i-simple-icons-github"
            variant="outline"
            class="justify-center"
            :loading="false"
            :disabled="false"
            @click="
              signIn.social({ provider: 'github', callbackURL: '/dashboard' })
            "
          >
            Github</UButton
          >
        </div>

        <USeparator label="Or" />

        <UForm
          :schema="schema"
          :state="state"
          class="space-y-4"
          @submit="onSubmit"
        >
          <UFormField label="Email" name="email" autocomplete="email" required>
            <UInput
              v-model="state.email"
              type="email"
              placeholder="Email Address"
              class="w-full"
            />
          </UFormField>
          <UFormField label="Password" name="password" required>
            <UInput
              v-model="state.password"
              type="password"
              placeholder="Password"
              class="w-full"
            />
          </UFormField>
          <UButton type="submit" color="primary" block> Sign in </UButton>
          <p
            v-if="authError"
            role="alert"
            class="text-center text-sm text-red-600 dark:text-red-400"
          >
            {{ authError }}
          </p>
        </UForm>
        <div class="text-center text-sm">
          Don't have an account?
          <UButton
            variant="link"
            color="primary"
            :disabled="false"
            to="/auth/register"
            class="-ml-2"
            >Register</UButton
          >
        </div>
      </div>
    </UCard>
  </UContainer>
</template>

<script setup lang="ts">
import * as z from "zod";
import { reactive } from "vue";
import type { FormSubmitEvent } from "@nuxt/ui";
import { useAuth } from "../../composables/useAuth";

const authError = ref("");

const schema = z.object({
  email: z.email("Invalid email address"),
  password: z
    .string("Password is required")
    .min(8, "Must be at least 8 characters"),
});

type Schema = z.output<typeof schema>;

const state = reactive<Partial<Schema>>({
  email: "",
  password: "",
});

const { signIn } = useAuth();
async function onSubmit(event: FormSubmitEvent<Schema>) {
  const { error } = await signIn.email({
    email: event.data.email,
    password: event.data.password,
    callbackURL: "/dashboard",
  });
  if (error) {
    authError.value =
      error?.message ||
      "Unable to sign in. Please check your credentials and try again.";
  }
}
</script>

<style scoped></style>
