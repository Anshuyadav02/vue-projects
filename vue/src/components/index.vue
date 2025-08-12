<template>
  <calcu_nav/>
  <div class="min-h-screen flex flex-col items-center justify-center bg-cover bg-center" style="background-image: url('https://images.pexels.com/photos/756861/pexels-photo-756861.jpeg');">
    
    <div class="w-full max-w-[430px] mt-10  bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl text-white space-y-8 max-[500px]:mt-28">
      
      <!-- Display -->
      <input
        v-model="display"
        type="text"
        readonly
        class="w-full h-[100px] bg-blue-200 text-white text-5xl text-right px-6 rounded-2xl border border-white/30 shadow-inner focus:outline-none font-mono tracking-wider"
      />

      <!-- Buttons -->
      <div class="grid grid-cols-4 gap-5">
        <button @click="clear" class="btn-lg bg-gradient-to-r from-red-500 to-pink-500">AC</button>
        <button @click="del" class="btn-lg bg-gradient-to-r from-yellow-400 to-yellow-600">DEL</button>
        <button @click="append('/')" class="btn-lg bg-gradient-to-r from-indigo-400 to-indigo-600">÷</button>
        <button @click="append('*')" class="btn-lg bg-gradient-to-r from-indigo-400 to-indigo-600">×</button>

        <button @click="append('7')" class="btn-digit-lg">7</button>
        <button @click="append('8')" class="btn-digit-lg">8</button>
        <button @click="append('9')" class="btn-digit-lg">9</button>
        <button @click="append('-')" class="btn-lg bg-gradient-to-r from-indigo-400 to-indigo-600">−</button>

        <button @click="append('4')" class="btn-digit-lg">4</button>
        <button @click="append('5')" class="btn-digit-lg">5</button>
        <button @click="append('6')" class="btn-digit-lg">6</button>
        <button @click="append('+')" class="btn-lg bg-gradient-to-r from-indigo-400 to-indigo-600">+</button>

        <button @click="append('1')" class="btn-digit-lg">1</button>
        <button @click="append('2')" class="btn-digit-lg">2</button>
        <button @click="append('3')" class="btn-digit-lg">3</button>
        <button @click="append('.')" class="btn-digit-lg">.</button>

        <button @click="append('00')" class="col-span-2 btn-digit-lg">00</button>
        <button @click="append('0')" class="btn-digit-lg">0</button>
        <button @click="calculate" class="btn-lg bg-gradient-to-r from-green-400 to-teal-500">=</button>
     </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import calcu_nav from './calcu_nav.vue';

const display = ref('');
const history = ref(JSON.parse(localStorage.getItem('data')) || []);

function append(value) {
  display.value += value;
}

function clear() {
  display.value = '';
}

function del() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    const result = eval(display.value);
    const entry = `${display.value} = ${result}`;
    history.value.unshift(entry);
    display.value = result.toString();
    localStorage.setItem('data', JSON.stringify(history.value));
  } catch (error) {
    display.value = 'Error';
  }
}

</script>

<style scoped>
.btn-lg {
  @apply text-white py-5 text-2xl rounded-2xl font-bold shadow-lg hover:opacity-90 transition-all;
}
.btn-digit-lg {
  @apply bg-white/20 text-white py-5 text-2xl rounded-2xl font-bold hover:bg-white/30 transition-all shadow;
}
</style>