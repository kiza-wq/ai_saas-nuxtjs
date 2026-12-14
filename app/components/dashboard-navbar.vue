<template>
  <div
    class="fixed h-16 top-0 right-0 left-0 sm:left-71 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md border-b border-gray-200 dark:border-gray-800"
  >
    <u-container
      class="flex h-full items-center justify-between sm:justify-end"
    >
      <UDrawer
        v-model:open="open"
        direction="left"
        :handle="false"
        :ui="{
          header: 'flex items-center justify-between h-16 px-5',
          container: 'p-0 w-72 gap-0',
        }"
      >
        <UButton
          label="Open"
          color="neutral"
          variant="subtle"
          icon="i-lucide-menu"
          class="sm:hidden"
        />
        <template #header>
          <Logo />
          <UButton
            color="neutral"
            variant="ghost"
            icon="i-lucide-x"
            @click="open = false"
          />
        </template>
        <template #body>
          <div class="flex flex-col h-full">
            <div class="flex-1 overflow-y-auto">
              <u-separator />
              <div class="px-3 py-4">
                <UNavigationMenu
                  :items="sidebarRoutes"
                  orientation="vertical"
                  class="data-[orientation=vertical]:w-full"
                  :ui="{ label: 'py-2.5', link: 'py-3' }"
                />
              </div>
            </div>
          </div>
        </template>
      </UDrawer>

      <UDropdownMenu v-if="user" :items="items">
        <UButton
          :icon="!user?.image ? 'lucide:circle-user-round' : undefined"
          color="primary"
          variant="solid"
        />
        <UAvatar
          v-if="user && user.image"
          :src="user.image"
          :alt="user.name"
          size="sm"
          class="ml-2"
        />
        <span>{{ user?.name }}</span>
      </UDropdownMenu>
      <ThemeToggler />
    </u-container>
  </div>
</template>
<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui";
import { sidebarRoutes } from "../constants/tools";

const open = ref(false);
const { logout, user, fetchSession, session } = useAuth();

const items = ref<DropdownMenuItem[]>([
  {
    label: "Profile",
    icon: "i-lucide-user",
    onSelect: () => {
      return navigateTo("/dashboard/profile");
    },
  },
  {
    label: "Logout",
    icon: "i-lucide-log-out",
    onSelect: async () => {
      await logout({ redirectTo: "/auth/login" });
    },
  },
]);

const { data: userData } = await useFetch("/api/user", {
  key: "userData",
});
</script>
<style scoped></style>
