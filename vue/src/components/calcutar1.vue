<template>
  <calcu_nav />

  <div class="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 p-6 flex items-end justify-center max-[500px]:pt-28  ">
    <div class="mt-6 w-[900px] h-[700px] bg-white rounded-2xl shadow-lg p-5 space-y-3 overflow-y-auto">
      <h2 class="text-xl font-bold text-gray-900 mb-4 border-b border-gray-300 pb-2">History</h2>

      <ul class="text-gray-800 text-sm space-y-3">
        
<li v-for="(item, index) in history" :key="index" class="flex justify-between items-center bg-gray-50 rounded-lg px-4 py-2 shadow-sm hover:shadow-md transition-shadow duration-300">
  
  <!-- Left: Index and Text -->
  <div class="flex items-center gap-2">
    <h1 class="text-gray-600 font-semibold pr-5">{{ index + 1 }}/</h1>
    <span class="max-w-[260px] text-xl truncate" :title="item">{{ item }}</span>
  </div>

  <!-- Right: Delete Button -->
  <button
    @click="promptDelete(index)" class="text-red-600 hover:text-red-800 focus:outline-none focus:ring-2 focus:ring-red-400 rounded p-1" aria-label="Delete history Data">
    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
      <path stroke-linecap="round" stroke-linejoin="round" d="M19 7L5 7M10 11v6M14 11v6M5 7l1-3h12l1 3M6 7h12v12a2 2 0 01-2 2H8a2 2 0 01-2-2V7z"/>
    </svg>
  </button>
</li>

      </ul>

      <div v-if="history.length === 0" class="text-center text-gray-500 ">No history available.</div>
    </div>
  </div>


  <div v-if="showConfirm" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 ">
    <div class="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 text-center">
      <h2 class="text-xl font-semibold text-gray-800 mb-4">Confirm Deletion</h2>
      <p class="text-gray-600 mb-6">Are you sure you want to delete this History?</p>
      <div class="flex justify-center gap-4">
        <button @click="cancelDelete" class="bg-gray-300 text-gray-800 px-4 py-2 rounded-xl hover:bg-gray-400">Cancel</button>
        <button @click="confirmDelete" class="bg-red-600 text-white px-4 py-2 rounded-xl hover:bg-red-700">Delete</button>
      </div>
    </div>
  </div>

  <!-- footer -->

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
import { ref, onMounted } from 'vue'
import calcu_nav from './calcu_nav.vue'

const history = ref([])
const showConfirm = ref(false)
const deleteIndex = ref(null)

onMounted(() => {
  const stored = localStorage.getItem('data')
  if (stored) {
    history.value = JSON.parse(stored)
  }
})


function promptDelete(index) {
  deleteIndex.value = index
  showConfirm.value = true
}


function confirmDelete() {
  if (deleteIndex.value !== null) {
    history.value.splice(deleteIndex.value, 1)
    localStorage.setItem('data', JSON.stringify(history.value))
  }
  showConfirm.value = false
  deleteIndex.value = null
}


function cancelDelete() {
  showConfirm.value = false
  deleteIndex.value = null
}
</script>
