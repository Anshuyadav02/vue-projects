// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

// Import your views/components
import Home from '../components/Home.vue';
import anshu from '../components/anshu.vue'
import HelloWorld from '@/components/HelloWorld.vue';
import test from '@/components/test.vue';
import test2 from '../components/test2.vue';
import crud from '../components/crud.vue'
import calcutar1 from '@/components/calcutar1.vue';
import calcu_nav from '@/components/calcu_nav.vue';
import index from '@/components/index.vue';
import crud1 from '@/components/crud1.vue';
import crud2 from '@/components/crud2.vue';
import tabel from '@/components/table.vue';

const routes = [
    { path: '/', component: Home },
    { path: '/Test2', component: test2 },
    { path: '/and', component: anshu },
    { path: '/world', component: HelloWorld },
    { path: '/Test', component: test },
    { path: '/crud', component: crud },
    { path: '/calucater1', component: calcutar1 },
    { path: '/calnav', component: calcu_nav },
    { path: '/index', component: index },
    { path: '/crud1', component: crud1 },
    { path: '/crud2', component: crud2 },
    { path: '/table', component: tabel },

]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router
