<template>
    <calcu_nav/>
  <div class="min-h-screen bg-gradient-to-br from-yellow-100 to-pink-100 flex items-center justify-center p-6 ">
    <div class="bg-white w-full max-w-md p-8 mt-20 rounded-3xl shadow-2xl border border-purple-300 max-[500px]:mt-24">
      
      <h2 class="text-center text-2xl font-bold text-purple-700 mb-6 ">
         {{ number }} to {{ limit }} 
         <p class="w-28 border-dotted border-b border-purple-700 mx-auto"></p>
      </h2>

      <ul class="space-y-2 text-lg text-gray-800 font-medium bg-purple-50 p-4 rounded-xl shadow-inner">
        <li  v-for="i in limit" :key="i" class="py-1 border-b border-dashed border-purple-300 last:border-none">
          {{ number }} × {{ i }} = {{ number * i }}
        </li>
      </ul>

      <div class="mt-6 space-y-4">
        <input  type="number"  v-model.number="number" placeholder="Which number table?" class="w-full px-4 py-3 border rounded-xl outline-purple-500 text-center text-lg shadow-sm">
        <input  type="number"  v-model.number="limit"  placeholder="How long do you want to watch?"  class="w-full px-4 py-3 border rounded-xl outline-pink-400 text-center text-lg shadow-sm"
        >
      </div>
    </div>
  </div>

  <!-- Footer -->

      <footer class="bg-gradient-to-r from-gray-100 via-purple-100 to-pink-200 text-gray-700 py-6 px-4 shadow-inner border-t border-purple-200 rounded-t-2xl">
  <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
    
  
    <div class="text-base md:text-lg font-semibold text-purple-700">
      Created by <span class="text-purple-900 font-bold">Anshu Yadav</span>
    </div>

      <div class="flex items-center gap-2 text-sm text-purple-700 hover:text-pink-600 transition-colors">
      <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-pink-500" viewBox="0 0 24 24" fill="currentColor">
        <path
          d="M7.75 2h8.5C19.55 2 22 4.45 22 7.75v8.5C22 19.55 19.55 22 16.25 22h-8.5C4.45 22 2 19.55 2 16.25v-8.5C2 4.45 4.45 2 7.75 2zm0 1.5C5.68 3.5 4 5.18 4 7.25v9.5C4 18.32 5.68 20 7.75 20h8.5c2.07 0 3.75-1.68 3.75-3.75v-8.5C20 5.68 18.32 4 16.25 4h-8.5zm8.5 2.25a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" />
      </svg>
      <a
        href="https://www.instagram.com/itz___ashu___0.2/"
        target="_blank"
        class="hover:underline font-medium">
        @itz_ashu_0.2
      </a>
    </div>

      <div class="flex items-center gap-2 text-sm text-purple-700 hover:text-pink-600 transition-colors">
      <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-pink-500" fill="currentColor" viewBox="0 0 24 24">
        <path
          d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
      </svg>
      <a
        href="https://www.google.com/maps/place/Suvaidyam/@25.8356764,84.8681551,998m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3992b3006a6ec4b3:0x998d01f7712e7ad9!8m2!3d25.8356716!4d84.87073!16s%2Fg%2F11v_2sx3kk?entry=ttu&g_ep=EgoyMDI1MDcxNi4wIKXMDSoASAFQAw%3D%3D"
        target="_blank"
        class="hover:underline font-medium">
        Suvaidyam, South Delhi
      </a>
    </div>
  </div>
</footer>
</template>

<script setup>
import { ref } from 'vue'
import calcu_nav from './calcu_nav.vue'


const number = ref(2)
const limit = ref(10)
</script>
