<template>
  <main id="profile-page">
    <h1 class="type">Perfil</h1>
    <p class="descrip">#EDITAR INFORMACIÓN DE USUARIO</p>
    
    <div class="container">
      <div class="profile-card">
        <form @submit.prevent="updateProfile">
          <div class="form-group">
            <label>Nombre de usuario</label>
            <input type="text" v-model="user.username" required :disabled="!isEditing">
          </div>
          
          <div class="form-group">
            <label>Correo electrónico</label>
            <input type="email" v-model="user.email" required :disabled="!isEditing">
          </div>

          <div class="form-group">
            <label>Rol</label>
            <input type="text" v-model="user.role" disabled style="text-transform: capitalize;">
          </div>

          <div class="form-group">
            <label>Nueva Contraseña (opcional)</label>
            <div class="password-wrapper">
              <input :type="showProfilePassword ? 'text' : 'password'" v-model="user.password" placeholder="Dejar en blanco para no cambiar" :disabled="!isEditing">
              <span class="material-icons toggle-password" @click="showProfilePassword = !showProfilePassword" v-if="isEditing">
                {{ showProfilePassword ? 'visibility_off' : 'visibility' }}
              </span>
            </div>
          </div>

          <div class="actions">
            <button type="button" class="btn-edit-toggle" v-if="!isEditing" @click="startEditing">Editar Perfil</button>
            <div v-else class="edit-buttons">
              <button type="button" class="btn-cancel" @click="cancelEditing">Cancelar</button>
              <button type="submit" class="btn-save">Guardar Cambios</button>
            </div>
          </div>
        </form>
      </div>
    </div>
    <Footer />
  </main>
</template>

<script>
import axios from 'axios';
import Swal from 'sweetalert2';
import Footer from '../components/Footer.vue';

const API_URL = import.meta.env.VITE_API_URL;

export default {
  components: {
    Footer
  },
  data() {
    return {
      isEditing: false,
      showProfilePassword: false,
      originalUser: {},
      user: {
        id: null,
        username: '',
        email: '',
        role: '',
        password: ''
      }
    };
  },
  created() {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      this.user.id = parsedUser.id;
      this.cargarDatosUsuario();
    } else {
      this.$router.push('/login');
    }
  },
  methods: {
    getAuthHeader() {
      return {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      };
    },
    async cargarDatosUsuario() {
      try {
        const response = await axios.get(`${API_URL}/api/usuarios/${this.user.id}`, this.getAuthHeader());
        this.user.username = response.data.username;
        this.user.email = response.data.email;
        this.user.role = response.data.role;
      } catch (error) {
        console.error('Error cargando usuario:', error);
      }
    },
    startEditing() {
      this.originalUser = { ...this.user };
      this.isEditing = true;
    },
    cancelEditing() {
      this.user = { ...this.originalUser };
      this.showProfilePassword = false;
      this.isEditing = false;
    },
    async updateProfile() {
      try {
        const response = await axios.put(`${API_URL}/api/usuarios/${this.user.id}`, {
          username: this.user.username,
          email: this.user.email,
          password: this.user.password
        }, this.getAuthHeader());

        const Toast = Swal.mixin({
          toast: true,
          position: 'top-end',
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true
        });

        Toast.fire({
          icon: 'success',
          title: response.data.message || 'Perfil actualizado correctamente'
        });
        
        // Actualizar localStorage con los nuevos datos (excepto password)
        const updatedUser = { ...this.user, password: undefined };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        
        // Limpiar campo password
        this.user.password = '';
        this.showProfilePassword = false;
        this.isEditing = false;
      } catch (error) {
        const Toast = Swal.mixin({
          toast: true,
          position: 'top-end',
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true
        });

        Toast.fire({
          icon: 'error',
          title: error.response?.data?.message || 'Error al actualizar perfil'
        });
      }
    }
  }
};
</script>

<style scoped>
#profile-page {
  display: flex;
  flex-direction: column;
}

.container {
  display: flex;
  justify-content: center;
  margin-top: 2rem;
}

.profile-card {
  background-color: var(--dark);
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  width: 100%;
  max-width: 500px;
}

.form-group {
  margin-bottom: 1.5rem;
}

label {
  display: block;
  color: var(--grey);
  margin-bottom: 0.5rem;
}

input {
  width: 100%;
  padding: 10px;
  background: var(--dark-alt);
  border: 1px solid transparent;
  border-radius: 5px;
  color: var(--light);
}

input:focus {
  outline: none;
  border-color: var(--primary);
}

input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-save {
  width: 100%;
  padding: 12px;
  background-color: var(--primary);
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-save:hover {
  background-color: #e68a00;
}

.btn-edit-toggle {
  width: 100%;
  padding: 12px;
  background-color: var(--primary);
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-edit-toggle:hover {
  background-color: #e68a00;
}

.edit-buttons {
  display: flex;
  gap: 10px;
}

.btn-cancel {
  width: 100%;
  padding: 12px;
  background-color: var(--grey);
  color: white;
  border-radius: 5px;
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

.password-wrapper {
  position: relative;
  width: 100%;
}

.toggle-password {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  color: var(--primary);
  user-select: none;
}
</style>