<template>
  <main id="More-page">
    <div class="top-header">
      <div class="header-left">
        <h1 class="type">Información</h1>
        <p class="descrip">#DETALLES DEL PRODUCTO</p>
        <button class="back-btn" @click="goBack">← Volver</button>
      </div>
      <div class="header-right" v-if="articulo">
        <h2>{{ articulo.producto }}</h2>
        <span class="category-tag">{{ articulo.categoria }}</span>
      </div>
    </div>

    <transition name="fade">
      <div v-if="articulo" class="article-container">

        <Carousel
          :items-to-show="3.95"
          :wrap-around="true"
          :transition="500"
          :autoplay="3000"
          :pause-autoplay-on-hover="true"
        >
          <Slide
            v-for="(img, index) in articulo.imagenes"
            :key="index"
            class="carousel__slide"
          >
            <img
              :src="img"
              alt="Imagen del artículo"
              class="carousel__image"
            />
          </Slide>

          <template #addons>
            <Pagination />
          </template>
        </Carousel>

        <div class="content-section">
          <h3>Descripción</h3>
          <p class="info">{{ articulo.info }}</p>

          <div class="stats-grid">
            <div class="stat-card">
              <span class="stat-label">Stock Disponible</span>
              <span class="stat-value">{{ articulo.stock }}</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">Precio</span>
              <span class="stat-value price">{{ articulo.precio }}</span>
            </div>
          </div>
        </div>
      </div>
    </transition>
    <Footer />
  </main>
</template>

<script>
import { defineComponent } from 'vue'
import { Carousel, Slide, Pagination } from 'vue3-carousel'
import axios from 'axios'
import Footer from '../components/Footer.vue'

import 'vue3-carousel/dist/carousel.css'

const API_URL = import.meta.env.VITE_API_URL;

export default defineComponent({
  name: 'MorePage',
  components: {
    Carousel,
    Slide,
    Pagination,
    Footer
  },
  data() {
    return {
      articulo: null
    }
  },
  created() {
    this.cargarArticulo()
  },
  methods: {
    goBack() {
      this.$router.go(-1)
    },
    async cargarArticulo() {
      try {
        const id = this.$route.params.id
        const response = await axios.get(
          `${API_URL}/api/articulos/${id}`
        )

        const articulo = response.data

        if (!articulo || !articulo.id) return

        const img = articulo.img

        this.articulo = {
          ...articulo,
          imagenes: img ? Array(5).fill(img) : [],
          info: 'Buscando información...'
        }

        this.buscarInfo(articulo.producto)
      } catch (error) {
        console.error('Error al cargar artículo:', error)
      }
    },

    async buscarInfo(producto) {
      try {
        const response = await axios.get(
          `${API_URL}/api/descripcion/${encodeURIComponent(producto)}`
        )

        this.articulo = {
          ...this.articulo,
          info: response.data.descripcion
        }
      } catch (error) {
        console.error('Error al buscar información:', error)

        this.articulo = {
          ...this.articulo,
          info: 'No se pudo obtener información adicional.'
        }
      }
    }
  }
})
</script>

<style scoped>
#More-page {
  display: flex;
  flex-direction: column;
}

.descrip {
  color: var(--grey);
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.type {
  color: var(--light);
  font-size: 2rem;
  text-transform: uppercase;
  margin: 0;
}

.article-container {
  max-width: 1000px;
  margin: 0 auto;
  background: var(--dark);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

.back-btn {
  background: transparent;
  color: var(--primary);
  border: 1px solid var(--primary);
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  transition: all 0.3s ease;
}

.back-btn:hover {
  background: var(--primary);
  color: var(--dark);
}

.top-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
}

.header-right {
  text-align: right;
}

h2 {
  font-size: 2.5rem;
  color: var(--primary);
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.category-tag {
  background-color: var(--dark-alt);
  color: var(--grey);
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.content-section {
  margin-top: 2rem;
  padding: 0 1rem;
}

h3 {
  color: var(--light);
  font-size: 1.5rem;
  margin-bottom: 1rem;
  border-bottom: 2px solid var(--primary);
  display: inline-block;
}

.info {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #e0e0e0;
  margin-bottom: 2rem;
  text-align: justify;
  background: rgba(255, 255, 255, 0.03);
  padding: 1.5rem;
  border-radius: 10px;
}

/* Stats Grid (Reemplazo de tabla) */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.stat-card {
  background: var(--dark-alt);
  padding: 1.5rem;
  border-radius: 15px;
  text-align: center;
  border: 1px solid rgba(255,255,255,0.05);
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: transform 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
  border-color: var(--primary);
}

.stat-label {
  color: var(--grey);
  font-size: 0.9rem;
  text-transform: uppercase;
}

.stat-value {
  font-size: 1.8rem;
  font-weight: bold;
  color: var(--light);
}

.stat-value.price {
  color: var(--primary-alt);
}

.carousel__slide {
  padding: 10px;
}

.carousel__image {
  background-color: var(--primary-alt);
  width: 100%;
  height: auto;
  object-fit: cover;
  border-radius: 15px;
  margin: 15px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.3);
}

.carousel__viewport {
  perspective: 2000px;
}

.carousel__track {
  transform-style: preserve-3d;
}

.carousel__slide {
  opacity: 0.9;
  transform: rotateY(-20deg) scale(0.85);
}

.carousel__slide--active {
  opacity: 1;
  transform: rotateY(0) scale(1.1);
}

.carousel__slide--prev {
  opacity: 1;
  transform: rotateY(-10deg) scale(0.85);
}

.carousel__slide--next {
  opacity: 1;
  transform: rotateY(10deg) scale(0.85);
}

/* Transición Fade */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
