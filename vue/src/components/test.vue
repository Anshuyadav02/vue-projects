<template>
  <div class="min-h-screen bg-gradient-to-br from-pink-50 to-purple-100 flex items-center justify-center p-4">
    <div class="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-8 border-t-4 border-pink-400">

      <div class="relative text-center mb-8 ">
        <h2 class="text-3xl font-bold text-pink-500 inline-block bg-white px-4 relative z-10">Login / Register</h2>
        <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-pink-300 rounded"></div>
      </div>

      <div class="space-y-5">
        <div>
          <label class="block text-gray-700 font-medium mb-1">Name</label>
          <input v-model="name" ref="nameinput" @input="msg=''" type="text" placeholder="Enter your name" class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400 transition" />
          
          <p v-if="msg" class="text-red-500 text-sm mt-1">{{ msg }}</p>
          
        </div>

        <div>
          <label class="block text-gray-700 font-medium mb-1">Email</label>
          <input v-model="email" ref="emailinput" @input="msg1=''" type="email" placeholder="Enter your email"
          class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400 transition" />
          
          <p v-if="msg1" class="text-red-500 text-sm mt-1">{{ msg1 }}</p>
        
        </div>

        <div>
          <label class="block text-gray-700 font-medium mb-1">Password</label>
          <input v-model="password" ref="passwordinput" @input="msg2=''" type="password" placeholder="Enter your password"
            class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400 transition" />
        
            <p v-if="msg2" class="text-red-500 text-sm mt-1">{{ msg2 }}</p>

          </div>

        <div>
          <label class="block text-gray-700 font-medium mb-1">Country</label>
          <select v-model="country" ref="countryinput" @change="msg3=''" class="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-pink-400 transition">
            <option value="">Select Country</option>
            <option>India</option>
            <option>USA</option>
            <option>China</option>  
          </select>
          
          <p v-if="msg3" class="text-red-500 text-sm mt-1">{{ msg3 }}</p>
        </div>

        <div>
          <span class="block text-gray-700 font-medium mb-1">Technology</span>
          <div class="flex gap-4 flex-wrap">
            
            <label class="inline-flex items-center gap-2">
              <input type="checkbox" value="Java" v-model="technology" @change="msg4=''" class="text-pink-500 border-gray-300 focus:ring-pink-400" />Java</label>

            <label class="inline-flex items-center gap-2">
            <input type="checkbox" value="Php" v-model="technology" @change="msg4=''" class="text-pink-500 border-gray-300 focus:ring-pink-Hello from Counter component!400" />Php</label>

          </div>
          <p v-if="msg4" class="text-red-500 text-sm mt-1">{{ msg4 }}</p>
        </div>

        <div>
          <label class="block text-gray-700 font-medium mb-1">Gender</label>
          <select v-model="gender" ref="genderinput" @change="msg5=''" class="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-pink-400 transition">
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Others</option>
          </select>
          <p v-if="msg5" class="text-red-500 text-sm mt-1">{{ msg5 }}</p>

        </div>

        <button @click="Submit"
          class="w-full bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-lg font-medium transition duration-200">
          {{ editIndex !== null ? 'Update' : 'Submit' }}
        </button>
      </div>
    </div>
  </div>
  
  <div v-if="formData" class="flex flex-wrap justify-center gap-6  px-4">
    <div v-for="(item, index) in formData" :key="index" class="w-full md:w-[45%] lg:w-[30%] bg-white border-y-4 border-pink-400 rounded-xl p-5 shadow-xl">
      <div class="flex gap-4">

        <div class="flex-1 space-y-2">
          <h1>{{ index+1 }}.</h1>
          <h3 class="text-lg font-semibold text-pink-600">Hi {{ item.name }}</h3>
          <p><strong>Name:</strong> {{ item.name }}</p>
          <p><strong>Email:</strong> {{ item.email }}</p>
          <p><strong>Password:</strong> {{ item.password }}</p>
          <p><strong>Country:</strong> {{ item.country }}</p>
          <p><strong>Technology:</strong> {{ item.technology.join(', ') }}</p>
          <p><strong>Gender:</strong> {{ item.gender }}</p>
          <div class="flex gap-3 pt-2">
            <button @click="deletedata(index)" class="flex-1 bg-red-500 hover:bg-red-600 text-white py-1 rounded-lg">Delete</button>
            <button @click="editdata(index)" class="flex-1 bg-green-500 hover:bg-green-600 text-white py-1 rounded-lg">Edit</button>
          </div>
        </div>
  
        <div class="w-32 h-36 border-2 border-gray-300 rounded-lg bg-gray-100 flex items-center justify-center text-xs text-gray-500 mt-2">
          Photo
        </div>
      </div>
    </div>
  </div>
  <test2/>
</template>

<script setup>
import { ref } from 'vue';
import test2 from './test2.vue';

const name = ref('');
const email = ref('');
const password = ref('');
const country = ref('');
const technology = ref([]);
const gender = ref('');

let formData = ref(JSON.parse(localStorage.getItem("users")) || []);
const editIndex = ref(null); 

const msg=ref('');
const msg1=ref('');
const msg2=ref('');
const msg3=ref('');
const msg4=ref('');
const msg5=ref('');

const nameinput=ref(null)
const emailinput=ref(null)
const passwordinput=ref(null)
const countryinput=ref(null)
const genderinput=ref(null)


function Submit() {

 if (!name.value) {
    msg.value='Please fill Name'
    nameinput.value?.focus();
    return;
 }  

 if (!email.value) {
    msg1.value='please fill Email'
    emailinput.value?.focus();
    return;
 }

 if (!password.value) {
    msg2.value='please fill Email'
    passwordinput.value?.focus();
    return;
 } 
 
 if (!country.value) {
    msg3.value='please fill Email'
    countryinput.value?.focus();
    return;
 }
 
 if (technology.value.length === 0) {
    msg4.value='please fill Email'
    technologyinput.value?.focus();
    return;
 }
 
 if (!gender.value) {
    msg5.value='please fill Email'
    genderinput.value?.focus();
    return;
 }

 const entry = {
    name: name.value,
    email: email.value,
    password: password.value,
    country: country.value,
    technology: [...technology.value], 
    gender: gender.value,
  };

  if (editIndex.value !== null) {
    formData.value[editIndex.value] = entry;
    editIndex.value = null;
  } else {
    formData.value.push(entry);
    localStorage.setItem("users", JSON.stringify(formData.value))
  } 


  name.value = email.value = password.value = country.value = gender.value = '';
  technology.value = [];
  
}

function deletedata(index) {
  if (confirm("Are you sure you want to delete this data?")) {
      formData.value.splice(index, 1);
  }
  name.value = email.value = password.value = country.value = gender.value = '';
  technology.value = [];
  localStorage.setItem("users", JSON.stringify(formData.value))
  }


function editdata(index) {
  const data = formData.value[index];
  name.value = data.name;
  email.value = data.email;
  password.value = data.password;
  country.value = data.country;
  technology.value = [...data.technology];
  gender.value = data.gender;
  editIndex.value = index;
  localStorage.setItem("users", JSON.stringify(formData.value))
}
</script>
