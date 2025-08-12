<template>
<label  for="text">Name</label>
<input v-model="name" ref="msgfocus1" @input="msg1=''" type="text">

<p v-if="msg1">{{ msg1 }}</p>

<label for="number">Age</label>
<input v-model="age" ref="msgfocus2" @input="msg2=''" type="number">

<p v-if="msg2">{{ msg2 }}</p>


<label for="text">Gender</label>
<select v-model="gender" ref="msgfocus3" @input="msg3=''">
    <option value="">Select-genders</option>
    <option value="male">male</option>
    <option value="female">female</option>
    <option value="Others">Others</option>
</select>

<p v-if="msg3">{{ msg3 }}</p>


<button @click="btn">Submit</button>

<div v-for="(item,index) in alldata" :key="index">
    <div>{{index+1}}</div>
    <div>{{item.name }}</div>
    <div>{{ item.age }}</div>
    <div>{{ item.gender }}</div>
    <div>
        <button @click="delete_btn(index)">Delete</button>
        <button @click="edite_btn(index)">Edite</button>

    </div>
</div>

</template>

<script setup>
import { ref } from 'vue';

const name=ref('');
const age=ref('');
const gender=ref('');

const alldata=ref([]);
const editIndex=ref(null);

const msg1 =ref('');
const msg2 =ref('');
const msg3 =ref('');

const msgfocus1=ref(null);
const msgfocus2=ref(null);
const msgfocus3=ref(null);

function btn() {
    
    if (!name.value) {
        msg1.value='please fill the Name'
        msgfocus1.value.focus();
        return;
    }

    if (!age.value) {
        msg2.value='please fill the Age'
        msgfocus2.value.focus();
        return;
    }
    
    if (!gender.value) {
        msg3.value='please fill the gender'
        msgfocus3.value.focus();
        return;
    }
    const data={
        name:name.value,
        age:age.value,
        gender:gender.value,
    };

    if (editIndex.value !==null) {
        alldata.value[editIndex.value]=data;
        editIndex.value=null;
    } else {
        alldata.value.push(data)
    }
    
    name.value=age.value=gender.value='';

};

function delete_btn(index) {
    if (confirm('delete')) {
        alldata.value.splice(index,1)
        name.value=age.value=gender.value='';
    }
}

function edite_btn(index) {
    const item=alldata.value[index]
    name.value=item.name;
    age.value=item.age;
    gender.value=item.gender;
    editIndex.value=index;

}

</script>