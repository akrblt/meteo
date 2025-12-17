<template>
<nav>
<router-link to="/">Météo Ste‑Croix</router-link> |
<router-link to="/meteo">Météo</router-link> |
<router-link to="/about">À propos</router-link>
</nav>
<router-view />
</template>


<style>
nav {
padding: 10px;
}
nav a {
margin-right: 10px;
}
</style>