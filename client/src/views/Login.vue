<template>
  <div class="main">
    <div class="container">
      <transition name="fade" mode="out-in">
      <div class="form" v-if="!isRegister" key="login">
        <form @submit.prevent="login" id="loginForm">
          <h2>Iniciar Sesión</h2>
          <input type="email" v-model="loginEmail" placeholder="Correo electrónico" required>
          <div class="password-wrapper">
            <input :type="showLoginPassword ? 'text' : 'password'" v-model="loginPassword" placeholder="Contraseña" required>
            <span class="material-icons toggle-password" @click="showLoginPassword = !showLoginPassword">
              {{ showLoginPassword ? 'visibility_off' : 'visibility' }}
            </span>
          </div>
          <div v-if="loginError" class="error-message">{{ loginError }}</div>
          <div v-if="loginSuccess" class="success-message">{{ loginSuccess }}</div>
          <div class="button-container">
            <button type="submit">Iniciar Sesión</button>
          </div>
          <div class="toggle-box">
            <p>¿No tienes cuenta? <a @click.prevent="toggleForm">Regístrate</a></p>
          </div>
        </form>
      </div>

      <div class="form" v-else key="register">
        <form @submit.prevent="register" id="registerForm">
          <h2>Registrarse</h2>
          <input type="text" v-model="registerUsername" placeholder="Nombre de usuario" required>
          <input type="email" v-model="registerEmail" placeholder="Correo electrónico" required>
          <div class="password-wrapper">
            <input :type="showRegisterPassword ? 'text' : 'password'" v-model="registerPassword" placeholder="Contraseña" required>
            <span class="material-icons toggle-password" @click="showRegisterPassword = !showRegisterPassword">
              {{ showRegisterPassword ? 'visibility_off' : 'visibility' }}
            </span>
          </div>
          <div class="admin-toggle">
            <span @click="showAdminInput = !showAdminInput" class="admin-link">{{ showAdminInput ? '- Cancelar Admin' : '+ Soy Administrador' }}</span>
            <input v-if="showAdminInput" type="password" v-model="adminSecret" placeholder="Código de acceso admin">
          </div>
          <div v-if="registerError" class="error-message">{{ registerError }}</div>
          <div v-if="registerSuccess" class="success-message">{{ registerSuccess }}</div>
          <div class="button-container">
            <button type="submit">Registrarse</button>
          </div>
          <div class="toggle-box">
            <p>¿Ya tienes cuenta? <a @click.prevent="toggleForm">Inicia sesión</a></p>
          </div>
        </form>
      </div>
      </transition>
    </div>
    <Footer class="login-footer" />
  </div>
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
      isRegister: false,
      showLoginPassword: false,
      showRegisterPassword: false,
      showAdminInput: false,
      loginEmail: '',
      loginPassword: '',
      registerUsername: '',
      registerEmail: '',
      registerPassword: '',
      adminSecret: '',
      loginError: '',
      loginSuccess: '',
      registerError: '',
      registerSuccess: ''
    };
  },
  methods: {
    toggleForm() {
      this.isRegister = !this.isRegister;
      this.showLoginPassword = false;
      this.showRegisterPassword = false;
      this.showAdminInput = false;
      this.adminSecret = '';
      this.loginError = '';
      this.registerError = '';
      this.loginSuccess = '';
      this.registerSuccess = '';
    },
    async login() {
      this.loginError = '';
      this.loginSuccess = '';
      try {
        const response = await axios.post(`${API_URL}/api/login`, {
          email: this.loginEmail,
          password: this.loginPassword
        });
        if (response.data && response.data.token) {
          this.loginSuccess = 'Inicio de sesión exitoso.';
          // Puedes guardar el token en localStorage si lo necesitas
          localStorage.setItem('token', response.data.token);
          localStorage.setItem('user', JSON.stringify(response.data.user));
          window.dispatchEvent(new Event('auth-change'));
          setTimeout(() => {
            this.$router.push('/admin');
          }, 800);
        } else {
          this.loginError = 'Respuesta inesperada del servidor.';
        }
      } catch (error) {
        if (error.response && error.response.data && error.response.data.message) {
          this.loginError = error.response.data.message;
        } else {
          this.loginError = 'Error al iniciar sesión.';
        }
      }
    },
    async register() {
      this.registerError = '';
      this.registerSuccess = '';
      try {
        const response = await axios.post(`${API_URL}/api/register`, {
          username: this.registerUsername,
          email: this.registerEmail,
          password: this.registerPassword,
          adminSecret: this.adminSecret
        });
        if (response.data && response.data.message) {
          this.registerSuccess = response.data.message;
          // Limpiar campos tras registro exitoso
          this.registerUsername = '';
          this.registerEmail = '';
          this.registerPassword = '';
          this.adminSecret = '';
          this.showAdminInput = false;
        } else {
          this.registerError = 'Respuesta inesperada del servidor.';
        }
      } catch (error) {
        if (error.response && error.response.data && error.response.data.message) {
          this.registerError = error.response.data.message;
        } else {
          this.registerError = 'Error al registrarse.';
        }
      }
    }
  }
};
</script>

<style scoped>
.app {
  display: flex;
  justify-content: space-between;
}

.main {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100vh;
  background-color: var(--black);
  position: relative; /* Para posicionar el footer */
}

.container {
  background-color: var(--dark);
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  width: 100%;
  max-width: 450px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.form {
  width: 100%;
}

form {
  width: 100%;
  margin: 0;
}

h2 {
  color: #fff;
  text-align: center;
}

input {
  width: 100%;
  padding: 15px;
  margin: 5px 0;
  border: none;
  border-bottom: 2px solid #fc7405; /* Línea divisoria naranja */
  background: transparent;
  color: #fff;
  transition: border-color 0.3s ease;
}

input:focus {
  outline: none;
  border-bottom-color: #fff; /* Feedback visual al escribir */
}

.button-container {
  display: flex;
  justify-content: center; /* Centra el botón dentro del formulario */
}

button {
  background-color: #ff9800; /* Naranja */
  color: #fff;
  padding: 15px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%; /* Asegura que el botón ocupe el ancho disponible */
  max-width: 150px; /* Limita el ancho máximo del botón */
}

button:hover {
  background-color: #f44336; /* Rojo más oscuro al pasar el ratón */
}

.toggle-box {
  text-align: center;
  margin-top: 15px;
  color: #fff;
}

.toggle-box a {
  color: #fc7405;
  text-decoration: none;
  font-weight: bold;
  cursor: pointer;
}

.toggle-box a:hover {
  text-decoration: underline;
}

/* Mensajes de error y éxito */
.error-message {
  color: #f44336;
  background: #fff3f3;
  border: 1px solid #f44336;
  border-radius: 4px;
  padding: 8px;
  margin-bottom: 8px;
  text-align: center;
}
.success-message {
  color: #388e3c;
  background: #e8f5e9;
  border: 1px solid #388e3c;
  border-radius: 4px;
  padding: 8px;
  margin-bottom: 8px;
  text-align: center;
}

/* Transición Fade */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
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
  color: #fc7405;
  user-select: none;
}

.admin-toggle {
  margin: 10px 0;
  text-align: right;
}

.admin-link {
  color: var(--grey);
  font-size: 0.8rem;
  cursor: pointer;
}

.login-footer {
  position: absolute;
  bottom: 1rem;
  text-align: center;
  color: var(--grey);
  font-size: 0.8rem;
  margin: 0; /* Override margin-top: auto from component */
}
</style>
