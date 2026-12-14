<template>
  <div class="py-4 w-full max-w-full text-center">
    <PageHeading
      title="Explore the power of AI"
      description="Chat with the smartest AI - Experience the power of AI."
    />
  </div>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
    <NuxtLink v-for="tool in tools" :key="tool.title" :to="tool.path">
      <UCard class="h-full pt-1 pb-5">
        <div class="mb-4 flex items-center">
          <UIcon :name="tool.icon" class="mr-2 text-primary" />
          <span class="font-semibold">{{ tool.title }}</span>
        </div>
        <p
          class="text-dimmed line-clamp-3 text-sm xl:line-clamp-none xl:text-base"
        >
          {{ tool.description }}
        </p>
      </UCard>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { tools } from "../../constants/tools";
definePageMeta({
  layout: "dashboard",
  middleware: "auth",
});
</script>

<style scoped></style>
