<template>
	<main id="home-page">
		<h1 class="type">INICIO</h1>
		<p class="descrip">#COMPONENTES ELECTRÓNICOS</p>
		<div class="main">
			<div v-if="loading" class="contenedor">
				<div v-for="n in 6" :key="n" class="skeleton-card">
					<div class="skeleton-image"></div>
					<div class="skeleton-info">
						<div class="skeleton-text title"></div>
						<div class="skeleton-text price"></div>
						<div class="skeleton-text btn"></div>
					</div>
				</div>
			</div>
			<div v-else-if="error" class="error-message">{{ error }}</div>
			<div v-else id="contenedor" class="contenedor">
				<div v-for="(producto, index) in productos" :key="index" class="index">
					<img :src="producto.img" :alt="`producto ${index + 1}`" class="image-container">
					<div class="informacion">
						<p>{{ producto.nombre }}</p>
						<p class="precio">{{ producto.precio }}<span>{{ producto.decimales }}</span></p>
						<div class="rating">
							<span class="star" v-for="star in 5" :key="star" :class="{highlight: star <= producto.rating}" @click="setRating(index, star)">
								&#9733;
							</span>
						</div>
						<button @click="verMas(producto)">Ver más</button>
					</div>
				</div>
			</div>
		</div>
		<Footer />
	</main>
  </template>
  
  <script>
	import axios from 'axios';
	import Footer from '../components/Footer.vue';

	const API_URL = import.meta.env.VITE_API_URL;

	export default {
		components: {
			Footer
		},
		data() {
			return {
				productos: [],
				loading: false,
				error: null
			};
		},
		created() {
			this.fetchProductos();
		},
		methods: {
			async fetchProductos() {
				this.loading = true;
				this.error = null;
				try {
					const response = await axios.get(`${API_URL}/api/articulos`);
					// Mapear los datos para mantener compatibilidad visual
					this.productos = response.data.map(item => ({
						id: item.id,
						nombre: item.producto,
						precio: `$${parseFloat(item.precio).toFixed(0)}`,
						decimales: `.${(parseFloat(item.precio).toFixed(2).split('.')[1])}`,
						rating: 0,
						img: item.img || 'src/img/img.jpg'
					}));
				} catch (err) {
					this.error = 'Error al cargar los productos';
				} finally {
					this.loading = false;
				}
			},
			setRating(index, value) {
				this.productos[index].rating = value;
			},
			verMas(producto) {
				this.$router.push(`/more/${producto.id}`);
			}
		}
	};
  </script>
  
  <style scoped>
	.error-message {
		color: red;
		font-size: 1.1rem;
		text-align: center;
		margin: 2rem 0;
	}
  #home-page {
	display: flex;
	flex-direction: column;
  }
  
  .main {
	display: flex;
	justify-content: center;
	width: 100%;
  }
  
  .descrip {
	color: var(--grey);
	font-size: 0.875rem;
	font-weight: 600;
	margin-bottom: 0.5rem;
  }
  
  .index {
	width: 100%; /* Ocupa todo el ancho de la celda del grid */
	height: 100%;
	display: flex;
	flex-direction: column;
  }
  
  .image-container {
	width: 100%; /* Imagen fluida */
	height: 200px;
	overflow: hidden;
	border-radius: 20px 20px 0 0;
  }
  
  .image-container img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	border-radius: inherit;
  }
  
  .scroll {
	background-color: aliceblue;
	box-shadow: .1rem .2rem .3rem #333;
  }
  
  .scroll img {
	filter: invert(15%);
  }
  
  .scroll h1 {
	color: #141C29;
  }
  
  .contenedor {
	display: grid;
	/* Grid responsivo automático: crea tantas columnas como quepan de mínimo 280px */
	grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
	gap: 30px;
	margin: 20px;
	width: 100%; /* Crucial: fuerza al grid a expandirse */
  }
  
  .contenedor > div {
	box-shadow: 0px 0px 5px 0px rgba(0, 0, 0, 0.75);
	background-color: #ffa049;
	border-radius: 20px;
	width: 100%;
	transition: transform 0.3s ease, background-color 0.3s ease;
  }
  
  .contenedor > div:hover {
	background-color: #2f2b24;
	transform: translateY(-5px); /* Efecto de elevación sutil */
  }
  
  .informacion {
	padding: 20px;
	display: flex;
	justify-content: space-between;
	align-items: center;
	flex-direction: column;
	flex-grow: 1; /* Empuja el contenido para llenar la tarjeta */
	gap: 10px;
	text-align: center;
  }
  
  .informacion > p:first-child {
	font-size: 25px;
	font-weight: 300;
	margin: 0;
  }
  
  .informacion .precio {
	font-size: 20px;
	font-weight: 500;
	margin: 0;
  }
  
  .informacion .precio span {
	font-size: 17px;
	font-weight: 300;
  }
  
  .informacion button {
	width: 90%;
	margin: 0 auto;
	background-color: #141C29;
	color: aliceblue;
	border: none;
	font-size: 20px;
	border-radius: 15px;
	padding: 10px 0px;
	transition: 0.3s;
  }
  
  .informacion button:hover {
	background-color: #0d0f16;
  }
  
  .rating {
	display: flex;
	flex-direction: row;
	justify-content: center;
	gap: 5px;
  }
  
  .star {
	cursor: pointer;
	font-size: 25px;
	color: #e8e8e8;
  }
  
  .star.highlight {
	color: #FFD700;
  }
  
  /* Skeleton Loader Styles */
  .skeleton-card {
	background-color: var(--dark-alt);
	border-radius: 20px;
	width: 100%;
	height: 100%;
	min-height: 350px;
	display: flex;
	flex-direction: column;
	overflow: hidden;
  }

  .skeleton-image {
	width: 100%;
	height: 200px;
	background-color: #4a484e;
	animation: pulse 1.5s infinite ease-in-out;
  }

  .skeleton-info {
	padding: 20px;
	display: flex;
	flex-direction: column;
	gap: 15px;
	align-items: center;
	flex-grow: 1;
  }

  .skeleton-text {
	background-color: #4a484e;
	border-radius: 10px;
	animation: pulse 1.5s infinite ease-in-out;
  }

  .skeleton-text.title { width: 70%; height: 25px; }
  .skeleton-text.price { width: 40%; height: 20px; }
  .skeleton-text.btn { width: 90%; height: 45px; margin-top: auto; border-radius: 15px; }

  @keyframes pulse {
	0% { opacity: 0.5; }
	50% { opacity: 1; }
	100% { opacity: 0.5; }
  }
  </style>
  