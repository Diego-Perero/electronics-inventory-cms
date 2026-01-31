<template>
	<main id="team-page">
		<h1 class="type">Acerca de</h1>
		<p class="descrip">#INFORMACIÓN DEL PROYECTO</p>
	  <div class="mainT">
		<div class="info-card"> 
		  <h2>CMS de Componentes Electrónicos</h2>
		  <p class="intro-text">
			Esta aplicación es un sistema integral para la gestión de inventario de productos electrónicos. 
			Desarrollada como un proyecto Full Stack, permite administrar productos, visualizar detalles en tiempo real y controlar el stock de manera eficiente.
		  </p>
		  
		  <div class="tech-stack">
			<h3>Tecnologías</h3>
			<div class="badges">
				<span class="badge">Vue.js</span>
				<span class="badge">Node.js</span>
				<span class="badge">Express</span>
				<span class="badge">MySQL</span>
			</div>
		  </div>
		</div>
		<Footer />
	  </div>
	</main>
  </template>
  
  <script>
  import Footer from '../components/Footer.vue';
  export default {
	components: {
	  Footer
	}
  }
  </script>

  <style scoped>
  #team-page {
	display: flex;
	flex-direction: column;
  }

  .descrip {
	color: var(--grey);
	font-size: 0.875rem;
	font-weight: 600;
	margin-bottom: 2rem;
  }
  
  .mainT {
	flex: 1;
	display: flex;
	flex-direction: column;
	max-width: 800px;
	width: 100%;
	margin: 0 auto;
  }
  
  .type {
	color: var(--light);
	font-size: 2rem;
	text-transform: uppercase;
	margin: 0;
  }
  
  .info-card {
	background-color: var(--dark);
	padding: 3rem;
	border-radius: 20px;
	box-shadow: 0 10px 30px rgba(0,0,0,0.5);
	text-align: center;
  }
  
  h2 {
	color: var(--primary);
	margin-bottom: 1.5rem;
	font-size: 2rem;
  }
  
  .intro-text {
	font-size: 1.1rem;
	line-height: 1.8;
	color: #e0e0e0;
	margin-bottom: 2.5rem;
  }

  h3 {
	color: var(--light);
	margin-bottom: 1rem;
	border-bottom: 2px solid var(--primary);
	display: inline-block;
  }

  .badges {
	display: flex;
	justify-content: center;
	gap: 15px;
	flex-wrap: wrap;
  }

  .badge {
	background-color: var(--dark-alt);
	color: var(--primary);
	padding: 8px 20px;
	border-radius: 20px;
	font-weight: bold;
	border: 1px solid rgba(255, 255, 255, 0.1);
	transition: transform 0.3s ease;
  }

  .badge:hover {
	transform: translateY(-3px);
	border-color: var(--primary);
  }
  </style>
  