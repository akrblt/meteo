import axios from 'axios'


const API_KEY = 'fc99732daf98cf7b19aa8424870b6014'
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'


export function getWeatherByCity(city) {
return axios.get(BASE_URL, {
params: {
q: city,
appid: API_KEY,
units: 'metric',
lang: 'fr'
}
})
}