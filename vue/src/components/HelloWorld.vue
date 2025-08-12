<!-- <template>
  <input type="text" v-model.lazy="msg" placeholder="enter..." class="bg-red-500" />
  <p>Message: {{ msg }}</p>

  <input type="text" v-model.lazy.trim="msg1" placeholder="enter..." class="bg-red-500" />
  <p>Message: {{ msg1 }}</p>

  <input type="number" v-model.lazy.trim="msg2" placeholder="enter..." class="bg-red-500" />
  <p>Message type: {{ typeof msg2 }}</p>

  <div class="flex items-center mt-4">
    <button class="bg-black px-5 py-1 mx-1 text-white font-bold text-2xl " @click="count--">-</button>
    <h1 class="bg-gray-200 px-10 pt-2">{{ count }}</h1>
    <button class="bg-black px-5 py-1 mx-1 text-white font-bold text-2xl" @click="count++">+</button>
  </div>

  <p>{{ msg3 }}</p>

  <p>Clicked Random Value: {{ anshu }}</p>

  <button @click="clickbtn" class="mt-2 bg-purple-600 text-white px-4 py-2 rounded">Click</button><br>
  
  
  <div class="pl-10 pt-10">
    <img v-if="image" :src="image" class="mt-4 rounded-lg shadow-lg w-64" />
    <p class="text-lg" >{{ msg4 }}</p>
    <button @click="showimg" class="bg-green-600 text-white px-4 py-2 rounded mt-2 mr-4">Show Image</button>  
    <button @click="hideimg" class="bg-red-600 text-white px-4 py-2 rounded mt-2">Hide Image</button>  
  </div>

</template>

<script setup>
import { ref } from 'vue'

const msg = ref('')
const msg1 = ref('')
const msg2 = ref('')
const count = ref(0)
const msg3 = ref('hello')
const anshu = ref('')
const image=ref('')
const msg4=ref('')

function clickbtn() {
  anshu.value = Math.ceil(Math.random() * 10)
};

function showimg() {
  image.value = "https://cdn.pixabay.com/photo/2022/03/07/10/47/bird-7053394_960_720.jpg" 
msg4.value=''
}

function hideimg() {
  image.value='';
  msg4.value = 'no more image'  
}
</script>-->


<!-- ================================================= -->


<!-- <template>
  <h1>Counter</h1>

  <div class="flex">
    <button class="border-x-2 border-y-2 border-x-purple-500 border-yellow-400" @click="dicrement">Dicrement</button>
    <h1 class="bg-slate-500 py-1 px-9 mx-2" :class="{ 'default-heading': isActive }">{{ count }}</h1>
    <button class="border-x-2 border-y-2 border-x-purple-500 border-yellow-400" @click="increment">Increment</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      count: 0,
      isActive: true,
    }
  },
  methods: {
    increment() {
      this.count++
      if (this.count > 0) {
        this.isActive = false;
      }
    },
    dicrement() {
      this.count--
      if (this.isActive < 0) {
        this.isActive = true;
      }
    },


  }
}
</script>
<style>
.default-heading {
  color: red;
}
</style> -->
<!-- ================================================== -->

<!-- <template>
  <h1>Counter</h1>

  <div class="flex">
    <button class="border-x-2 border-y-2 border-x-purple-500 border-yellow-400" @click="decrement">
      Dicrement
    </button>

    <p class="bg-slate-500 py-1 px-9 mx-2" :class="{ 'default-heading': isActive, 'style': style }">
      {{ count }}
    </p>

    <button class="border-x-2 border-y-2 border-x-purple-500 border-yellow-400" @click="increment">
      Increment
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const count = ref(0)
const isActive = ref(true)
const style = ref(true)

function increment() {
  count.value++
  if (count.value > 0) {
    isActive.value = false
    style.value = false
  }
}

function decrement() {
  count.value--
  if (count.value < 0) {
    isActive.value = true
    style.value = true
  }
}
</script>

<style>
.default-heading {
  color: red;
}

.style {
  font-size: 30px;
  background-color: black;
}
</style> -->

<template>
  <div class="min-h-screen flex items-center justify-center" :style="{ backgroundColor: bgColor }" @click="changeColor">
    <button class="text-3xl font-bold text-white shadow-lg p-4 rounded-lg">
      Click to Change Color</button>

  </div>
</template>

<script setup>
import { ref } from 'vue'

// 1. Reactive background color
const bgColor = ref(getRandomColor())

function getRandomColor() {
  const letters = '0123456789ABCDEF'
  let color = '#'
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)]
  }
  return color
}

function changeColor() {
  bgColor.value = getRandomColor()
}
</script>
