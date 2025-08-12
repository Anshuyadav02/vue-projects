<template>
  <div class="min-h-screen bg-gray-100 flex flex-col md:flex-row p-4 gap-4">

    <!-- Sidebar -->
    <div class="w-full md:w-1/3 bg-white rounded-2xl shadow p-4">
      <div class="flex flex-wrap items-center justify-center gap-4">
        <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="User" class="w-24 h-24 rounded-full" />
        <div v-for="(item, index) in alldata" :key="index" class="text-start">
          <h2 class="text-xl font-bold text-gray-800">{{ item.fname }} {{ item.lname }}</h2>
          <p class="text-sm text-gray-500">{{ item.email }}</p>
          <p class="text-sm text-gray-500">{{ item.number }}</p>
          <p class="text-sm text-gray-500">{{ item.address }}</p>
        </div>
      </div>

      <div class="mt-6 space-y-3">
        <button class="w-full text-left text-gray-700 hover:text-blue-600">👤 My Profile</button>
        <button class="w-full text-left text-gray-700 hover:text-blue-600">📦 Orders</button>
        <button class="w-full text-left text-gray-700 hover:text-blue-600">❤️ Wishlist</button>
        <button class="w-full text-left text-gray-700 hover:text-blue-600">💳 Saved Cards</button>
        <button @click="edite_profile(0)" class="w-full text-left text-gray-700 hover:text-blue-600">⚙️ Edit
          Profile</button>
        <button @click="logout(index)" class="w-full text-left text-red-500 hover:text-red-700">🚪 Logout</button>
      </div>
    </div>

    <!-- Main Content -->
    <div class="w-full md:w-2/3 bg-white rounded-2xl shadow p-4">
      <h2 class="text-2xl font-semibold text-gray-800 mb-6">Edit Profile</h2>
      <div class="space-y-5">
        <div class="flex flex-col md:flex-row gap-4">
          <div class="flex-1">
            <label class="block text-gray-700 mb-1">First Name</label>
            <input type="text" v-model="fname" placeholder="Anshu"
              class="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div class="flex-1">
            <label class="block text-gray-700 mb-1">Last Name</label>
            <input type="text" v-model="lname" placeholder="Yadav"
              class="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>

        <div>
          <label class="block text-gray-700 mb-1">Email</label>
          <input type="email" v-model="email" placeholder="user@example.com"
            class="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        <div>
          <label class="block text-gray-700 mb-1">Phone Number</label>
          <input type="number" v-model="number" placeholder="+91 9876543210"
            class="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        <div>
          <label class="block text-gray-700 mb-1">Address</label>
          <textarea rows="4" v-model="address"
            class="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Address..."></textarea>
        </div>

        <button @click="save" type="submit"
          class="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition">Save Changes</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const fname = ref('')
const lname = ref('')
const age = ref('')
const gender = ref('')

const alldata = ref(JSON.parse(localStorage.getItem("storage")) || []);
const editIndex = ref(null)

const error1 = ref('');
const error2 = ref('');
const error3 = ref('');
const error4 = ref('');

const fnameinput = ref(null)
const lnameinput = ref(null)
const ageinput = ref(null)
const genderinput = ref(null)


function btn() {

  if (!fname.value) {
    error1.value = "Please fill this First Name"
    fnameinput.value.focus();
    return;
  }

  if (!lname.value) {
    error2.value = 'please fill this Last Name'
    lnameinput.value.focus();
    return;
  }

  if (!age.value) {
    error3.value = 'please fill this Age'
    ageinput.value.focus();
    return;
  }

  if (age.value < 18 || age.value > 100) {
    error3.value = 'Please fill under 18 and 100 !'
    ageinput.value.focus();
    return;
  }

  if (!gender.value) {
    error4.value = 'Please select gender';
    genderinput.value.focus();
    return;
  }
  const data = {
    fname: fname.value,
    lname: lname.value,
    age: age.value,
    gender: gender.value,

  };

  if (editIndex.value !== null) {
    alldata.value[editIndex.value] = data;
    editIndex.value = null;
    return;

  } else {
    alldata.value.push(data)
    localStorage.setItem('', JSON.stringify(alldata.value))
  }

  fname.value = lname.value = age.value = gender.value = '';

};

function delete_btn(index) {

  if (confirm('Are you sor you want to delte this data')) {
    alldata.value.splice(index, 1)
    fname.value = lname.value = age.value = gender.value = '';
    localStorage.setItem('storage', JSON.stringify(alldata.value))
  }
};


function edit_btn(index) {
  const item = alldata.value[index]
  fname.value = item.fname;
  lname.value = item.lname;
  age.value = item.age;
  gender.value = item.gender;
  editIndex.value = index;
};

</script>

<style>
@keyframes delayed-shake {
  0% {
    transform: translateX(0);
  }

  1% {
    transform: translateX(-5px);
  }

  2% {
    transform: translateX(5px);
  }

  3% {
    transform: translateX(-5px);
  }

  4% {
    transform: translateX(5px);
  }

  5% {
    transform: translateX(0);
  }

  100% {
    transform: translateX(0);
  }
}

.delayed-shake {
  animation: delayed-shake 3s ease-in-out infinite;
}
</style>