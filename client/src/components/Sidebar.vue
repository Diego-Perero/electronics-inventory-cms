<template>
	<aside :class="`${is_expanded ? 'is-expanded' : ''}`">
		<div class="logo">
			<img :src="logoURL" alt="Robot" /> 
		</div>

		<div class="menu-toggle-wrap">
			<button class="menu-toggle" @click="ToggleMenu">
				<span class="material-icons">keyboard_double_arrow_right</span>
			</button>
		</div>

		<h3>#Tienda electrónica</h3>
		<div class="menu">
			<router-link to="/" class="button">
				<span class="material-icons">home</span>
				<span class="text">Inicio</span>
			</router-link>
			<router-link to="/info" class="button">
				<span class="material-icons">info_outline</span>
				<span class="text">Info</span>
			</router-link>
		</div>

		<div class="flex"></div>
		
		<div class="menu">
			<router-link to="/login" class="button" v-if="!isLoggedIn">
				<span class="material-icons">admin_panel_settings</span>
				<span class="text">Admin</span>
			</router-link>

			<div v-else>
				<router-link to="/admin" class="button" v-if="userRole === 'admin'">
					<span class="material-icons">inventory_2</span>
					<span class="text">Inventario</span>
				</router-link>
				<router-link to="/profile" class="button">
					<span class="material-icons">person</span>
					<span class="text">Perfil</span>
				</router-link>
				<button class="button logout-btn" @click="logout">
					<span class="material-icons">logout</span>
					<span class="text">Salir</span>
				</button>
			</div>
		</div>
	</aside>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import logoURL from '../assets/logoe.png'
import Swal from 'sweetalert2'

const router = useRouter()
const is_expanded = ref(localStorage.getItem("is_expanded") === "true")
const isLoggedIn = ref(false)
const userRole = ref('')

const ToggleMenu = () => {
	is_expanded.value = !is_expanded.value
	localStorage.setItem("is_expanded", is_expanded.value)
}

const checkAuth = () => {
	const token = localStorage.getItem('token')
	isLoggedIn.value = !!token
	const user = JSON.parse(localStorage.getItem('user'))
	userRole.value = user ? user.role : ''
}

const logout = () => {
	Swal.fire({
		title: '¿Cerrar sesión?',
		text: "¿Estás seguro de que quieres salir?",
		icon: 'warning',
		showCancelButton: true,
		confirmButtonColor: '#ffa049',
		cancelButtonColor: '#d33',
		confirmButtonText: 'Sí, salir',
		cancelButtonText: 'Cancelar',
		background: '#1b1a1d',
		color: '#f1f5f9'
	}).then((result) => {
		if (result.isConfirmed) {
			localStorage.removeItem('token')
			localStorage.removeItem('user')
			window.dispatchEvent(new Event('auth-change'))
			router.push('/login')
		}
	})
}

onMounted(() => {
	checkAuth()
	window.addEventListener('auth-change', checkAuth)
})

onUnmounted(() => {
	window.removeEventListener('auth-change', checkAuth)
})
</script>

<style lang="scss" scoped>
aside {
	display: flex;
	flex-direction: column;
	background-color: var(--dark);
	color: var(--light);
	width: calc(2rem + 32px);
	overflow: hidden;
	min-height: 100vh;
	padding: 1rem;
	transition: 0.2s ease-in-out;
	position: sticky;
	top: 0;

	.flex {
		flex: 1 1 0%;
	}

	.logo {
		margin-bottom: 0.5rem;
		img {
			width: 2rem;
		}
	}

	.menu-toggle-wrap {
		display: flex;
		justify-content: flex-end;
		margin-bottom: 1rem;
		position: relative;
		top: 0;
		transition: 0.2s ease-in-out;

		.menu-toggle {
			transition: 0.2s ease-in-out;
			.material-icons {
				font-size: 2rem;
				color: var(--light);
				transition: 0.2s ease-out;
			}
			
			&:hover {
				.material-icons {
					color: var(--primary);
					transform: translateX(0.5rem);
				}
			}
		}
	}

	h3, .button .text {
		opacity: 0;
		transition: opacity 0.3s ease-in-out;
	}

	h3 {
		color: var(--grey);
		font-size: 0.875rem;
		margin-bottom: 0.5rem;
		text-transform: uppercase;
	}

	.menu {
		margin: 0 -1rem;

		.button {
			display: flex;
			align-items: center;
			text-decoration: none;
			width: 100%;

			transition: 0.2s ease-in-out;
			padding: 0.5rem 1rem;

			.material-icons {
				font-size: 2rem;
				color: var(--light);
				transition: 0.2s ease-in-out;
			}
			.text {
				color: var(--light);
				transition: 0.2s ease-in-out;
			}

			&:hover {
				background-color: var(--dark-alt);

				.material-icons, .text {
					color: var(--primary);
				}
			}

			&.router-link-exact-active {
				background-color: var(--dark-alt);
				border-right: 5px solid var(--primary);

				.material-icons, .text {
					color: var(--primary);
				}
			}
		}
	}

	.logout-btn {
		&:hover .material-icons, &:hover .text {
			color: #F44336; /* Rojo para salir */
		}
	}

	.footer {
		opacity: 0;
		transition: opacity 0.3s ease-in-out;

		p {
			font-size: 0.875rem;
			color: var(--grey);
		}
	}

	&.is-expanded {
		width: var(--sidebar-width);

		.menu-toggle-wrap {
			top: -3rem;
			
			.menu-toggle {
				transform: rotate(-180deg);
			}
		}

		h3, .button .text {
			opacity: 1;
		}

		.button {
			.material-icons {
				margin-right: 1rem;
			}
		}

		.footer {
			opacity: 0;
		}
	}

	@media (max-width: 1024px) {
		position: absolute;
		z-index: 99;
	}
}
</style>