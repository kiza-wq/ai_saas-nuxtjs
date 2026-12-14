<template>
  <footer class="bg-zinc-950 text-zinc-400 py-20 mt-20 xl:mt-35">
    <div class="max-w-7xl mx-auto px-6">
      <div class="grid grid-cols-2 md:grid-cols-6 gap-10">
        <!-- Logo -->
        <div class="place-self-center max-w-25 sm:max-w-50">
          <NuxtLink
            to="/"
            class="flex gap-1 flex-wrap items-center font-bold text-xs md:text-lg lg:text-xl"
          >
            <NuxtImg
              src="/logo.svg"
              class="rounded-lg w-8 sm:w-8"
              alt="ΔELTA AI"
            />
            <span class="text-white">ΔELTA</span>
            <span class="text-green-500"> AI </span>
          </NuxtLink>

          <p class="text-xs sm:text-sm leading-relaxed mt-3">
            Our AI-powered SaaS platform helps individuals and businesses work
            smarter, save time, and unlock their creativity.
          </p>
        </div>

        <!-- Platform -->
        <div class="place-self-center">
          <h4 class="text-white font-semibold mb-6">Platform</h4>

          <div class="space-y-3 text-sm">
            <NuxtLink
              to="/dashboard"
              class="block hover:text-white transition-colors"
            >
              Try AI Tools
            </NuxtLink>

            <NuxtLink
              to="/dashboard"
              class="block hover:text-white transition-colors"
            >
              Generate Images
            </NuxtLink>

            <NuxtLink
              to="/dashboard"
              class="block hover:text-white transition-colors"
            >
              Code with AI
            </NuxtLink>
          </div>
        </div>

        <!-- Company -->
        <div class="place-self-center">
          <h4 class="text-white font-semibold mb-6">Company</h4>

          <div class="space-y-3 text-sm">
            <NuxtLink to="/" class="block hover:text-white transition-colors">
              About Us
            </NuxtLink>

            <NuxtLink to="/" class="block hover:text-white transition-colors">
              Careers
            </NuxtLink>

            <NuxtLink to="/" class="block hover:text-white transition-colors">
              Press
            </NuxtLink>
          </div>
        </div>

        <!-- Legal -->
        <div class="place-self-center">
          <h4 class="text-white font-semibold mb-6">Legal</h4>

          <div class="space-y-3 text-sm">
            <NuxtLink to="/" class="block hover:text-white transition-colors">
              Privacy Policy
            </NuxtLink>

            <NuxtLink to="/" class="block hover:text-white transition-colors">
              Terms of Service
            </NuxtLink>

            <NuxtLink to="/" class="block hover:text-white transition-colors">
              Our Partners
            </NuxtLink>
          </div>
        </div>

        <!-- Get the App -->
        <div class="flex flex-col place-self-center">
          <h4 class="text-white font-semibold mb-6 mx-auto">Get the app</h4>

          <div class="flex flex-col gap-4 mx-auto">
            <div
              class="bg-zinc-900 border border-zinc-700 px-6 py-3 rounded-2xl cursor-pointer hover:border-zinc-400 transition-colors"
            >
              <Icon
                name="fa6-brands:app-store-ios"
                size="25"
                class="text-white"
              />
            </div>

            <div
              class="bg-zinc-900 border border-zinc-700 px-6 py-3 rounded-2xl cursor-pointer hover:border-zinc-400 transition-colors"
            >
              <Icon
                name="fa6-brands:google-play"
                size="25"
                class="text-white"
              />
            </div>
          </div>
        </div>

        <!-- Delta Solutions -->
        <a href="#" class="place-self-center mt-10">
          <NuxtImg src="/ds-logo.png" alt="DELTA SOLUTIONS" class="w-40" />
        </a>
      </div>

      <!-- Bottom -->
      <div
        class="border-t border-zinc-800 mt-20 pt-10 text-xs flex flex-col md:flex-row justify-between items-center gap-6"
      >
        <div>© 2026 ΔELTA AI. Powered by ΔELTA SOLUTIONS.</div>

        <div class="flex gap-8">
          <a href="#" class="hover:text-white transition-colors">
            <Icon name="fa6-brands:x-twitter" size="20" />
          </a>

          <a href="#" class="hover:text-white transition-colors">
            <Icon name="fa6-brands:instagram" size="20" />
          </a>

          <a href="#" class="hover:text-white transition-colors">
            <Icon name="fa6-brands:linkedin" size="20" />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts"></script>

<style scoped></style>
