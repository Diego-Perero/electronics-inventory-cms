<template>
  <footer class="footer">
    <p>&copy; {{ new Date().getFullYear() }} CMS Componentes. Todos los derechos reservados. | Autor: Diego Perero</p>
  </footer>
</template>

<script>
export default {
  name: 'Footer'
}
</script>

<style scoped>
.footer {
  margin-top: auto;
  padding-top: 2rem;
  text-align: center;
  color: var(--grey);
  font-size: 0.8rem;
  width: 100%;
}
</style>