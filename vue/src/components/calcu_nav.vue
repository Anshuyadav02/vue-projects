<template>
  <nav
    class="bg-cover bg-center text-white shadow-xl px-6 py-4 bg-slate-500 border-b-2 border-yellow-50 fixed w-full z-10">
    <div class="backdrop-brightness-50 max-w-7xl mx-auto flex items-center justify-between py-2 px-2 rounded-xl ">
      <!-- Logo & Brand -->
      <div class="flex items-center space-x-4">
        <div
          class="w-12 h-12 rounded-full bg-white text-purple-800 font-bold text-2xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
          AY
        </div>
        <span class="text-xl sm:text-2xl font-semibold tracking-wide">Anshu Yadav</span>
      </div>

      <!-- Desktop Navigation -->
      <ul class="hidden md:flex space-x-10 text-lg font-medium pr-2">
        <li>
          <a href="/index" class="hover:text-yellow-300 transition duration-300">Calculator</a>
        </li>

        <li>
          <a href="/calucater1" class="hover:text-yellow-300 transition duration-300">History</a>
        </li>

        <li>
          <a href="/table" class="hover:text-yellow-300 transition duration-300">Table</a>
        </li>
      </ul>

      <!-- Mobile Toggle -->
      <button @click="menuOpen = !menuOpen" class="md:hidden focus:outline-none">
        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>

    <!-- Mobile Menu -->
    <transition name="fade">
      <div v-if="menuOpen"
        class="md:hidden mt-4 text-center space-y-3 text-lg font-medium backdrop-brightness-75 py-4 rounded-xl">
        <a href="/index" class="block py-2 hover:bg-white/10 rounded">Calculator</a>
        <a href="/calucater1" class="block py-2 hover:bg-white/10 rounded">History</a>
        <a href="/table" class="block py-2 hover:bg-white/10 rounded">Table</a>
      </div>
    </transition>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
const menuOpen = ref(false)
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
