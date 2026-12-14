<template>
  <section
    class="w-full rounded-2xl border border-gray-200 bg-white/70 p-10 backdrop-blur-md dark:border-gray-800 dark:bg-gray-900/70 xl:p-20"
  >
    <p v-if="status === 'pending'" class="text-sm text-gray-500" role="status">
      Loading profile…
    </p>

    <p v-else-if="error" class="text-sm text-red-700" role="alert">
      Could not load your profile.
    </p>

    <section v-else class="flex w-full justify-center">
      <UForm class="flex max-w-5xl flex-col items-center gap-5">
        <img
          class="w-16 rounded-full object-cover xl:w-30"
          :src="profile.picture ? profile.picture : '/placeholder.png'"
          alt="No Image"
        />

        <UFormField label="Name:" class="w-full">
          <UInput
            v-model="profile.name"
            icon="i-lucide-user-round"
            size="xl"
            variant="outline"
            color="primary"
            highlight
            disabled
            placeholder="your-username"
            autocomplete="username"
            class="w-full"
          />
        </UFormField>

        <UFormField label="Email:" class="w-full">
          <UInput
            v-model="profile.email"
            type="email"
            icon="i-lucide-mail"
            size="xl"
            variant="outline"
            color="primary"
            highlight
            disabled
            class="w-full"
          />
        </UFormField>

        <div class="flex flex-col gap-5 xl:flex-row">
          <UFormField label="Used Tokens:">
            <UInput
              v-model="profile.usedTokens"
              icon="i-lucide-coins"
              size="xl"
              variant="outline"
              color="primary"
              highlight
              disabled
              class="w-full"
            />
          </UFormField>

          <UFormField label="Available Tokens:">
            <UInput
              v-model="profile.yourTokens"
              icon="i-lucide-coins"
              size="xl"
              variant="outline"
              color="primary"
              highlight
              disabled
              class="w-full"
            />
          </UFormField>
        </div>
        <TokenModal v-model:open="isTopUpModalOpen" />
        <UButton
          class="w-full justify-center"
          type="button"
          size="xl"
          icon="lucide-credit-card-plus"
          @click="isTopUpModalOpen = true"
        >
          Top Up Tokens
        </UButton>
      </UForm>
    </section>
  </section>
</template>

<script setup lang="ts">
definePageMeta({
  layout: "dashboard",
  middleware: "auth",
});

const { data, status, error } = await useFetch("/api/user");

type UserProfile = {
  picture: string;
  name: string;
  email: string;
  usedTokens: number;
  yourTokens: number;
};

const profile = reactive<UserProfile>({
  picture: data.value?.userData?.image ?? "",
  name: data.value?.userData?.name ?? "",
  email: data.value?.userData?.email ?? "",
  usedTokens: data.value?.usedTokens ?? 0,
  yourTokens: data.value?.limitTokens ?? 0,
});

const isTopUpModalOpen = ref(false);
</script>
