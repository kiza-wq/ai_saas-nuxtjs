<template>
  <div v-if="status != 'pending'" class="mt-auto">
    <u-separator></u-separator>
    <div class="px-3">
      <div class="py-6 px-2">
        <div class="text-sm mb-4 space-y-2">
          <p>
            {{ userData ? userData.usedTokens : 0 }}/{{
              userData ? userData.limitTokens : 50
            }}
          </p>
          <u-progress v-model="progress"></u-progress>
        </div>
        <UButton
          icon="lucide-credit-card-plus"
          color="primary"
          @click="isTopUpModalOpen = true"
          class="w-full justify-center"
          >Top Up Tokens</UButton
        >
      </div>
    </div>
    <TokenModal v-model:open="isTopUpModalOpen" />
  </div>
</template>

<script setup lang="ts">
const { data: userData, status } = await useFetch("/api/user", {
  key: "userData",
});

const progress = computed(() => {
  if (userData.value) {
    return (userData.value.usedTokens / userData.value.limitTokens) * 100;
  }
  return 0;
});

const isTopUpModalOpen = ref(false);
</script>

<style scoped></style>
