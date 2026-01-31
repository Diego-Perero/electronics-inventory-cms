// src/plugins/vuetify.js
import 'vuetify/styles' // Importa los estilos de Vuetify
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

export default createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi', // Configura los íconos de Material Design Icons
  },
})
