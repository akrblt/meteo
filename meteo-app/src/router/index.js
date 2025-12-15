import { createRouter, createWebHistory } from 'vue-router'
import MeteoSteCroix from '../views/MeteoSteCroix.vue'
import MeteoVille from '../views/MeteoVille.vue'
import About from '../views/About.vue'


const routes = [
{ path: '/', component: MeteoSteCroix },
{ path: '/meteo', component: MeteoVille },
{ path: '/about', component: About }
]


export default createRouter({
history: createWebHistory(),
routes
})