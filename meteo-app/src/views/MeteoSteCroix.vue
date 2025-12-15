<script setup>
import { ref, onMounted, computed } from 'vue'
import { getWeatherByCity } from '../services/weatherService'


const weather = ref(null)


onMounted(async () => {
const response = await getWeatherByCity('Sainte-Croix,CH')
weather.value = response.data
})


const weatherIcon = computed(() => {
if (!weather.value) return ''
return `https://openweathermap.org/img/wn/${weather.value.weather[0].icon}@2x.png`
})
</script>


<template>
<div v-if="weather">
<h1>Météo à {{ weather.name }}</h1>
<img :src="weatherIcon" />
<p>{{ weather.weather[0].description }}</p>
<p>Température actuelle : {{ weather.main.temp }} °C</p>
<p>Température maximum : {{ weather.main.temp_max }} °C</p>
<p>Température minumum : {{ weather.main.temp_min }} °C</p>
</div>
</template>