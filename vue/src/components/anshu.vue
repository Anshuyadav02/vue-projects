<template>
  <counter name="Anshu yadav" :user="user":getdata="getdata"/>
    <div>
        <h1>Hello world</h1>
        <button v-on:click="hello('hello ')" class="border border-red-500">call hello funcation</button><br>
        <button v-on:mouseover="anshu('hello bhai')">click</button><br>
        <input class="border-red-600 bg-pink-400 outline-red-950" type="text" v-model="email" placeholder="Enter your email"><br><br>
        <input class="border-red-600 bg-pink-400 outline-red-950" type="password" v-model="passwerd" placeholder="Enter your passwerd"><br><br>
        <button v-on:click="getdata()" class="bg-slate-600">Get value</button><br><br>
       
        <h1>Technology</h1>
       
        <label for="java">java</label>
        <input type="checkbox" value="java" id="java" v-model="technology">
       
        <label for="php">Php</label>
        <input type="checkbox" value="php" id="php" v-model="technology">
       
        <label for="node">node</label>
        <input type="checkbox" value="node" id="node" v-model="technology">
        
        <h1>section Technology:{{technology}}</h1>
 
        <h1>who i am</h1>
        <label for="student">student</label>
        <input type="radio" value="student" name="who" v-model="who" id="student" >

        <label for="Developer">Developer</label>
        <input type="radio" value="Developer" name="who" v-model="who" id="Developer" >
 
        <h1>I am a:{{who}}</h1>
        
        <button v-on:click="show=!show" class=" border border-black bg-white text-black px-5">Toggle</button>
        <h1 v-if="show">If  condition</h1>
        <h1 v-else="show">Else condition</h1>
    </div>

     
</template>

<script  >
import { vShow } from 'vue'
import Counter from './test2.vue'

export default {
  data() {
    return {
      email: null,
      passwerd: null,
      technology: [],
      who:null,
      show:true,
      user:{ name:"anshu yadav",email:"yadavanshu10@gmail.com"}
    }
  },
  methods: {
    hello(data) {
      alert(data)
      console.log("What are you doing")
    },
    anshu(index) {
      alert(index)
      console.log('Hi')
    },
    getdata() {
      console.log("email", this.email, "password", this.passwerd)
      console.log('parent function called')
    }
  },
  components:{
    Counter
  }
}
</script>