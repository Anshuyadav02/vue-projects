<template>
    <h1 class="bg-red-100  text-blue">{{msg}} kumar</h1>
    <p>{{ msg }}</p>
</template>
<script setup>
defineProps({
    msg: String
})
</script>
