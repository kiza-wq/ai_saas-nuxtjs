<template>
  <div class="h-full">
    <!-- Hero -->
    <u-container>
      <div
        class="flex flex-col items-center justify-center text-center py-32 sm:py-48 lg:py-56"
      >
        <h1 class="text-4xl xl:text-6xl font-bold tracking-tight">
          Try our amazing AI tools!
        </h1>
        <p
          class="mt-6 text-lg text-dimmed max-w-4xl line-clamp-4 xl:line-clamp-none"
        >
          Our AI-powered SaaS platform helps individuals and businesses work
          smarter, save time, and unlock their creativity. With powerful AI
          tools and intelligent automation, you can simplify everyday tasks,
          generate content, enhance images, and boost productivity.
        </p>
        <div class="mt-6">
          <div class="flex gap-4 flex-wrap">
            <UButton
              icon="lucide:external-link"
              to="/dashboard"
              size="lg"
              color="primary"
              >Get Started</UButton
            >
            <UButton
              icon="lucide:rocket"
              color="neutral"
              variant="outline"
              :ui="{ leadingIcon: 'text-primary' }"
              to="/dashboard"
              >Explore Tools</UButton
            >
          </div>
        </div>
        <div class="mt-6 flex flex-wrap items-center gap-4">
          <UAvatarGroup>
            <UAvatar src="/users/user1.jpg" alt="User 1" />
            <UAvatar src="/users/user2.jpg" alt="User 2" />
            <UAvatar src="/users/user3.jpg" alt="User 3" />
            <UAvatar src="/users/user4.jpg" alt="User 4" />
            <UAvatar src="/users/user5.jpg" alt="User 5" />
          </UAvatarGroup>
          <p>Loved by 10k+ people</p>
        </div>
      </div>
    </u-container>

    <!-- Features / Tools -->
    <UContainer>
      <div
        class="flex flex-col items-center justify-center text-center mb-10 sm:mb-20"
      >
        <h2 class="text-2xl md:text-4xl font-bold text-center mb-2">
          Explore the power of AI
        </h2>
        <p class="text-muted font-light text-sm md:text-lg text-center">
          Everything you need to create. enhance, and optimize your content with
          cutting-edge AI Technology.
        </p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        <UCard
          v-for="tool in tools"
          :key="tool.id"
          class="h-full"
          :ui="{ body: 'h-full' }"
        >
          <div class="flex flex-col space-y-2 h-full">
            <div class="flex-1">
              <UButton
                :icon="tool.icon"
                size="md"
                color="primary"
                variant="subtle"
              />
              <h6 class="font-semibold my-4">{{ tool.title }}</h6>
              <p class="text-dimmed line-clamp-3 xl:line-clamp-5 pb-2">
                {{ tool.description }}
              </p>
            </div>
            <div class="mt-auto">
              <UButton
                :to="tool.path"
                trailing-icon="lucide:arrow-right"
                size="md"
                >{{ tool.title }}</UButton
              >
            </div>
          </div>
        </UCard>
      </div>
    </UContainer>

    <!-- Reviews -->
    <UContainer class="mt-32 sm:mt-48 lg:mt-56 mb-40">
      <div
        class="flex flex-col items-center justify-center text-center mb-10 sm:mb-20"
      >
        <h2 class="text-2xl md:text-4xl font-bold text-center mb-2">
          Loved by customers
        </h2>
        <p class="text-muted font-light text-sm md:text-lg text-center">
          Checkout the review, what our existing customers says about out tools
          and product!
        </p>
      </div>
      <div
        class="column-1 md:columns-2 lg:columns-3 gap-8 space-y-8 scroll-mt[calc(var--(--header-height)+140px +128px+96px)] mt-12"
      >
        <div v-for="review in reviews" :key="review.title">
          <UCard class="h-full" :ui="{ body: 'h-full' }">
            <p>{{ review.review }}</p>
            <template #footer>
              <div class="flex items-center gap-3">
                <UAvatar size="xl" :src="review.url" />
                <div>
                  <h6 class="text-lg font-bold">{{ review.username }}</h6>
                  <p class="text-sm">{{ review.designation }}</p>
                </div>
              </div>
            </template>
          </UCard>
        </div>
      </div>
    </UContainer>
  </div>
</template>

<script setup>
import { tools } from "../constants/tools";
import { reviews } from "../constants/reviews";
</script>

<style scoped></style>
