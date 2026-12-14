<template>
  <div class="min-h-screen flex flex-col items-center relative">
    <!-- Navbar -->
    <app-navbar>
      <template #right>
        <theme-toggler />
      </template>
    </app-navbar>
    <div class="flex flex-1 pt-16 w-full sm:w-auto">
      <slot />
    </div>
  </div>
</template>

<script setup></script>

<style scoped></style>
