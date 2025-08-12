<template>
  <label for="text">Name</label>
  <input v-model="name" type="text" id="text">

  <label for="number">Name</label>
  <input v-model="age" type="number" id="number">

  <label for="ab">gender</label>
  <select v-model="gender" id="ab">
    <option value="">Select-Gender</option>
    <option value="Male">Male</option>
    <option value="Female">Female</option>
    <option value="other">other</option>
  </select>

  <button @click="btn">{{ editIndex !== null ? 'Update' : 'Submit' }}</button>


  <table>
    <thead>
      <tr>
        <th>No</th>
        <th>Name</th>
        <th>Age</th>
        <th>Gender</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr v-if="alldata.length === 0">
        <td colspan="5">No data found</td>
      </tr>
      <tr v-for="(item, index) in alldata" :key="index">
        <td>{{ index + 1 }}</td>
        <td>{{ item.name }}</td>
        <td>{{ item.age }}</td>
        <td>{{ item.gender }}</td>
        <td>
          <button @click="deletebtn(index)">Delete</button>
          <button @click="editebtn(index)">Edit</button>
        </td>
      </tr>
    </tbody>
  </table>

</template>

<script setup>
import { ref } from 'vue';

const name = ref('');
const age = ref('');
const gender = ref('');

const alldata = ref([]);
const editIndex = ref(null);

function btn() {

  const data = {
    name: name.value,
    age: age.value,
    gender: gender.value,
  };

  if (editIndex.value !== null) {
    alldata.value[editIndex.value] = data;
    editIndex.value = null;
  } else {
    alldata.value.push(data);
  }

  name.value = age.value = gender.value = '';
}

function deletebtn(index) {
  if (confirm('Are your sor you want to delete this data?')) {
    alldata.value.splice(index, 1)
    name.value = age.value = gender.value = '';

  }
}

function editebtn(index) {
  const item = alldata.value[index];
  name.value = item.name;
  age.value = item.age;
  gender.value = item.gender;
  editIndex.value = index;
}
</script>