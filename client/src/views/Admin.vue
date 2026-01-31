<template>
    <main id="Setting-page">
        <h1 class="type">ADMIN</h1>
        <p class="descrip">#PÁGINA PARA HACER CRUD</p>
        <div class="container">
            <button class="btn btn-add" @click="formNuevo">
            Agregar
            </button>
            <div class="table-responsive">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>PRODUCTO</th>
                        <th>CATEGORIA</th>
                        <th>STOCK</th>
                        <th>PRECIO</th>
                        <th>IMG</th>
                        <th class="text-center">ACCIONES</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="articulo in articulos" :key="articulo.id">
                        <td>{{ articulo.id }}</td>
                        <td>{{ articulo.producto }}</td>
                        <td>{{ articulo.categoria }}</td>
                        <td>{{ articulo.stock }}</td>
                        <td>{{ articulo.precio }}</td>
                        <td>
                            <img :src="articulo.img" alt="Imagen del artículo" style="max-width: 100px; height: auto;" v-if="articulo.img && articulo.img !== 'None'">
                            <span v-else>No image</span>
                        </td><td class="text-center">
                            <button class="btn btn-edit" @click="formEditar(articulo.id, articulo.producto, articulo.categoria, articulo.stock, articulo.precio, articulo.img)">
                            Editar
                            </button>
                            <button class="btn btn-delete" @click="borrar(articulo.id)">
                            Eliminar
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
            </div>
            <!-- Dialogo para CREAR y EDITAR -->
            <div v-if="dialog" class="dialog-overlay">
                <div class="dialog">
                <div class="dialog-header">
                    <h2>{{ operacion === 'crear' ? 'Nuevo Artículo' : 'Editar Artículo' }}</h2>
                </div>
                <div class="dialog-body">
                    <form @submit.prevent="guardar">
                        <input type="hidden" v-model="articulo.id">
                        <div>
                            <label for="producto">Producto:</label>
                            <input type="text" id="producto" v-model="articulo.producto" required>
                        </div>
                        <div>
                            <label for="categoria">Categoria:</label>
                            <input type="text" id="categoria" v-model="articulo.categoria" required>
                        </div>
                        <div>
                            <label for="stock">Stock:</label>
                            <input type="number" id="stock" v-model="articulo.stock" required>
                        </div>
                        <div>
                            <label for="precio">Precio:</label>
                            <input type="number" id="precio" v-model="articulo.precio" required>
                        </div>
                        <div>
                            <label for="img">Imágen:</label>
                            <input type="text" id="img" v-model="articulo.img" required>
                        </div>
                        <div class="dialog-footer">
                            <button type="button" class="btn btn-cancel" @click="closeDialog">Cancelar</button>
                            <button type="submit" class="btn btn-save">Guardar</button>
                        </div>
                    </form>
                </div>
                </div>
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
            articulos: [],
            dialog: false,
            operacion: '',
            articulo: {
                id: null,
                producto: '',
                categoria: '',
                stock: '',
                precio: '',
                img: ''
            }
        }
    },
    created() {
        this.mostrar();
    },
    methods: {
        mostrar() {
            axios.get(`${API_URL}/api/articulos/`)
                .then(response => {
                    this.articulos = response.data;
                })
                .catch(error => {
                    console.error('Error fetching articulos:', error);
                });
        },
        formNuevo() {
            this.dialog = true;
            this.operacion = 'crear';
            this.articulo = { id: null, producto: '', categoria: '', stock: '', precio: '', img: '' };
        },
        formEditar(id, producto, categoria, stock, precio, img) {
            this.articulo = { id, producto, categoria, stock, precio, img };
            this.dialog = true;
            this.operacion = 'editar';
        },
        closeDialog() {
            this.dialog = false;
        },
        guardar() {
            if (this.operacion === 'crear') {
                axios.post(`${API_URL}/api/articulos/`, this.articulo)
                    .then(response => {
                        this.mostrar();
                        this.closeDialog();
                    })
                    .catch(error => {
                        console.error('Error creating articulo:', error);
                    });
            } else if (this.operacion === 'editar') {
                axios.put(`${API_URL}/api/articulos/` + this.articulo.id, this.articulo)
                    .then(response => {
                        this.mostrar();
                        this.closeDialog();
                    })
                    .catch(error => {
                        console.error('Error updating articulo:', error);
                    });
            }
        },
        borrar(id) {
            Swal.fire({
                title: '¿Confirma eliminar el registro?',
                confirmButtonText: `Confirmar`,
                showCancelButton: true,
            }).then((result) => {
                if (result.isConfirmed) {
                    axios.delete(`${API_URL}/api/articulos/` + id)
                        .then(response => {
                            this.mostrar();
                        })
                        .catch(error => {
                            console.error('Error deleting articulo:', error);
                        });
                    Swal.fire('¡Eliminado!', '', 'success');
                }
            });
        }
    }
}
</script>

<style scoped>
#Setting-page {
    display: flex;
    flex-direction: column;
}
.container {
    margin: 0 auto;
    padding: 20px;
    width: 100%;
    height: 100%;
}
.table-responsive {
    overflow-x: auto;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
}

.descrip {
	color: var(--grey);
	font-size: 0.875rem;
	font-weight: 600;
	margin-bottom: 0.5rem;
}

table {
    border-collapse: collapse;
    width: 100%;
    background-color: var(--dark);
    min-width: 600px;
}
th, td {
    padding: 15px;
    text-align: left;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}
th {
    background-color: var(--dark-alt);
    color: var(--primary);
    text-transform: uppercase;
    font-size: 0.85rem;
    letter-spacing: 1px;
}
tr:hover {
    background-color: rgba(255, 255, 255, 0.02);
}
.btn {
    padding: 10px 20px;
    border: none;
    border-radius: 4px;
    color: #ffffff;
    cursor: pointer;
    font-size: 16px;
    transition: transform 0.2s, opacity 0.2s;
}
.btn:hover {
    transform: translateY(-2px);
    opacity: 0.9;
}
.btn-add {
    background-color: var(--primary);
    margin-bottom: 10px;
}
.btn-edit {
    background-color: #E91E63;
	width: 100px;
}
.btn-delete {
    background-color: #F44336;
	width: 100px;
	margin-top: 5px;
}
.btn-cancel {
    background-color: var(--grey);
    margin: 15px 5px 0px 5px;
}
.btn-save {
    background-color: var(--primary-alt);
    margin: 15px 0px 0px 5px;
}
.text-center {
    text-align: center;
}
.dialog-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(3px);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
}
.dialog {
    background: var(--dark);
    padding: 30px;
    border-radius: 15px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
    width: 500px;
    max-width: 90%;
    animation: fadeIn 0.3s ease;
}
.dialog-header {
    padding: 10px;
    border-bottom: 1px solid #ffffff;
}
.dialog-footer {
    text-align: right;
}
#producto, #categoria, #stock, #precio, #img {
    margin: 5px 0px 0px 5px;
    padding: 5px;
    padding: 10px;
    background: var(--dark-alt);
    width: 100%;
    border-radius: 5px;
    border: 1px solid transparent;
    color: var(--light);
}
#producto:focus, #categoria:focus, #stock:focus, #precio:focus, #img:focus {
    outline: none;
    border-color: var(--primary);
}
label {
    display: flex;
    width: 100px;
    padding-top: 10px;
    color: var(--grey);
    font-size: 0.9rem;
}
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
}
</style>
