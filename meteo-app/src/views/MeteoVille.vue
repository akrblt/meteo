<script setup>
import { ref, computed } from 'vue'
import { getWeatherByCity } from '../services/weatherService'


const city = ref('')
const weather = ref(null)


async function searchWeather() {
const response = await getWeatherByCity(city.value)
weather.value = response.data
}


const weatherIcon = computed(() => {
if (!weather.value) return ''
return `https://openweathermap.org/img/wn/${weather.value.weather[0].icon}@2x.png`
})
</script>


<template>
<h1>Recherche météo</h1>
<input v-model="city" placeholder="Nom de la ville" />
<button @click="searchWeather">Rechercher</button>


<div v-if="weather">
<h2>{{ weather.name }}</h2>
<img :src="weatherIcon" />
<p>{{ weather.weather[0].description }}</p>
<p> Temperature actuelle :  {{ weather.main.temp }} °C</p>
<p> Temperature maximum : {{ weather.main.temp_max }} °C</p>
<p>Temperature minumum :  {{ weather.main.temp_min }} °C</p>
</div>
</template>