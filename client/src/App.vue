<template>
	<div class="app">
		<!-- Sidebar -->
		<Sidebar />

		<!-- Content -->
		<router-view />

	</div>
</template>

<script setup>
import Sidebar from './components/Sidebar.vue'
</script>

<style lang="scss">
:root {
	--primary: #ffa049;
	--primary-alt: #22c55e;
	--grey: #64748b;
	--dark: #1b1a1d;
	--black: #000000;
	--dark-alt: #3c3a40;
	--light: #f1f5f9;
	--sidebar-width: 300px;
}

* {
	margin: 0;
	padding: 0;
	box-sizing: border-box;
	font-family: 'Fira sans', sans-serif;
}

body {
	background: var(--black);
	color: var(--light);
}

button {
	cursor: pointer;
	appearance: none;
	border: none;
	outline: none;
	background: none;
}

.app {
	display: flex;
	height: 100vh; /* Fuerza a la app a ocupar toda la pantalla */
	overflow: hidden; /* Evita que el body tenga scroll */

	main {
		flex: 1 1 0;
		padding: 2rem;
		overflow-y: auto; /* El scroll ocurre solo aquí, dejando el sidebar quieto */

		@media (max-width: 1024px) {
			padding-left: 6rem;
		}
	}
}
</style>