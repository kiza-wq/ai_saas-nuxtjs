<script setup lang="ts">
const open = defineModel<boolean>("open", { default: false });

type TokenOffer = {
  tokens: number;
  price: number;
};

const offers: TokenOffer[] = [
  { tokens: 200, price: 5 },
  { tokens: 500, price: 10 },
  { tokens: 1000, price: 15 },
  { tokens: 2000, price: 25 },
];
</script>

<template>
  <UModal
    v-model:open="open"
    title="Choose a token offer"
    description="Select an offer."
    :ui="{ content: 'w-full max-w-[720px] p-5 m-1' }"
  >
    <template #body>
      <div class="space-y-5">
        <label
          v-for="offer in offers"
          :key="offer.tokens"
          class="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-3.5 transition hover:border-indigo-600 hover:bg-primary/70"
        >
          <input
            type="radio"
            name="token-offer"
            :value="offer.tokens"
            class="accent-indigo-600"
          />
          <span>{{ offer.tokens.toLocaleString() }} tokens</span>
          <strong class="ml-auto">{{ offer.price }} €</strong>
        </label>
        <UButton
          icon="lucide-coins"
          color="primary"
          class="w-full justify-center"
          size="xl"
          >Buy Tokens</UButton
        >
      </div>
    </template>
  </UModal>
</template>
