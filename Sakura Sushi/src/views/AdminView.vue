<template>
    <ion-page>
        <Navbar />
        <ion-content>
            <div class="admin-container"> 
                    <!-----------Panel de usuarios------------------>
                <div class="admin-card">
                    <h1>Administración de usuarios</h1>
                    <ion-button class="btn-agregar" @click="mostrarFormulario = true">Agregar usuario</ion-button>
                    <br><br>
                    <div class="table-container">
                        <div v-if="usuarios.length === 0">No hay usuarios registrados.</div>
                        <ion-card v-for="usuario in usuarios" :key="usuario.id">
                            <ion-card-header>
                                <ion-card-title>{{ usuario.Nombre }} {{ usuario.Apellido }}</ion-card-title>
                            </ion-card-header>
                            <ion-card-content>
                                <p><strong>Correo:</strong> {{ usuario.Correo }}</p>
                                <p><strong>Rol:</strong> {{ usuario.Rol }}</p>
                                <ion-button @click="modificar(usuario)">Editar</ion-button>
                                <ion-button @click="confirmarEliminar(usuario.id)">Eliminar</ion-button>
                            </ion-card-content>
                        </ion-card>
                    </div>
                </div>
            
                    <!-----------Panel de platillos------------------>
                <div class="admin-card">
                    <h1>Administración de platillos</h1>
                    <ion-button class="btn-agregar" @click="mostrarFormularioPlatillo = true">Agregar platillo</ion-button>
                    <br><br>
                    <div class="table-container">
                        <div v-if="platillos.length === 0">No hay platillos registrados.</div>
                        <ion-card v-for="platillo in platillos" :key="platillo.id">
                            <ion-card-header>
                                <ion-card-title>{{ platillo.Nombre }}</ion-card-title>
                            </ion-card-header>
                            <ion-card-content>
                                <p><strong>Relleno:</strong> {{ platillo.Relleno }}</p>
                                <p><strong>Cubierto:</strong> {{ platillo.Cubierto }}</p>
                                <p><strong>Precio:</strong> ${{ platillo.Precio }}</p>
                                <p><strong>Imagen:</strong></p>
                                <img :src="platillo.Imagen" alt="Imagen del platillo" width="100">
                                <ion-button @click="editarPlatillo(platillo)">Editar</ion-button>
                                <ion-button @click="eliminarPlatillo(platillo.id)">Eliminar</ion-button>
                            </ion-card-content>
                        </ion-card>
                    </div>
                </div>
            </div>
        </ion-content>

        <!-- //------Formularios de usuarios ----------------- -->
        <!-- //para mostrar formulario de registro de usuario -->
        <ion-modal class="form-modal" :is-open="mostrarFormulario" @did-dismiss="mostrarFormulario = false">
            <div class="modal-container">
                <ion-card class="form-card">
                    <ion-card-header>
                        <ion-card-title>Agregar Usuario</ion-card-title>
                    </ion-card-header>
                    <ion-card-content>
                        <form @submit.prevent="guardarUsuario">
                            <ion-input
                                v-model="nuevoNombre"
                                type="text"
                                placeholder="Nombre de nuevo usuario"
                                required
                            />
                            <ion-input
                                v-model="nuevoApellido"
                                type="text"
                                placeholder="Apellido del nuevo usuario"
                                required
                            />
                            <ion-input
                                v-model="nuevoCorreo"
                                type="email"
                                placeholder="Correo"
                                required
                            />
                            <ion-input
                                v-model="nuevoPassword"
                                type="password"
                                placeholder="Contraseña"
                                required
                            />
                            <ion-select v-model="nuevoRol" required placeholder="Rol de usuario">
                                <ion-select-option value="" disabled>Selecciona un rol</ion-select-option>
                                <ion-select-option value="Cocina">Cocina</ion-select-option>
                                <ion-select-option value="Mesero">Mesero</ion-select-option>
                                <ion-select-option value="Administrador">Administrador</ion-select-option>
                            </ion-select>
                            <ion-button type="submit">Crear Usuario</ion-button>
                            <ion-button type="button" @click="mostrarFormulario = false">Cancelar</ion-button>
                        </form>
                        <div v-if="mensaje" class="success-message">{{ mensaje }}</div>
                    </ion-card-content>
                </ion-card>
            </div>
        </ion-modal>

        <!-- //para mostrar formulario de edicion de usuario -->
        <ion-modal class="form-modal" :is-open="mostrarEditar" @did-dismiss="mostrarEditar = false">
            <div class="modal-container">
                <ion-card class="form-card">
                    <ion-card-header>
                        <ion-card-title>Editar Usuario</ion-card-title>
                    </ion-card-header>
                    <ion-card-content>
                        <form @submit.prevent="guardarCambios">
                            <ion-input
                                v-model="editNombre"
                                type="text"
                                placeholder="Nombre de usuario"
                                required
                            />
                            <ion-input
                                v-model="editApellido"
                                type="text"
                                placeholder="Apellido de usuario"
                                required
                            />
                            <ion-input
                                v-model="editCorreo"
                                type="email"
                                placeholder="Correo"
                                required
                                />
                            <ion-input
                                v-model="editPassword"
                                type="password"
                                placeholder="Contraseña"
                                required
                            />
                            <ion-select v-model="editRol" required placeholder="Rol de usuario">
                                <ion-select-option value="" disabled>Selecciona un rol</ion-select-option>
                                <ion-select-option value="Cocina">Cocina</ion-select-option>
                                <ion-select-option value="Mesero">Mesero</ion-select-option>
                            </ion-select>
                            <ion-button type="submit">Guardar Cambios</ion-button>
                            <ion-button type="button" @click="mostrarEditar = false">Cancelar</ion-button>
                        </form>
                        <div v-if="mensaje" class="success-message">{{ mensaje }}</div>
                    </ion-card-content>
                </ion-card>
            </div>
        </ion-modal>

        <!-- //------Formularios de platillos ----------------- -->
        <!-- //formulario para agregar platillo -->

        <ion-modal class="form-modal" :is-open="mostrarFormularioPlatillo" @did-dismiss="mostrarFormularioPlatillo = false">
            <div class="modal-container">
                <ion-card class="form-card">
                    <ion-card-header>
                        <ion-card-title>Agregar Platillo</ion-card-title>
                    </ion-card-header>
                    <ion-card-content>
                        <form @submit.prevent="guardarPlatillo">
                            <ion-input
                                v-model="nombrePlatillo"
                                type="text"
                                placeholder="Nombre del platillo"
                                required
                            />
                            <ion-input
                                v-model="rellenoPlatillo"
                                type="text"
                                placeholder="Relleno del platillo"
                                required
                            />
                            <ion-input
                                v-model="cubiertoPlatillo"
                                type="text"
                                placeholder="Cubierto del platillo"
                                required
                            />
                            <ion-input
                                v-model="precioPlatillo"
                                type="number"
                                placeholder="Precio del platillo"
                                required
                            />
                            <ion-input
                                type="file"
                                accept="image/*"
                                @change="seleccionarImagen"
                                required
                            />
                            <ion-button type="submit">Crear Platillo</ion-button>
                            <ion-button type="button" @click="mostrarFormularioPlatillo = false">Cancelar</ion-button>
                        </form>
                        <div v-if="mensaje" class="success-message">{{ mensaje }}</div>
                    </ion-card-content>
                </ion-card>
            </div>
        </ion-modal>

        <!-- //formulario para editar platillo -->
        <ion-modal class="form-modal" :is-open="mostrarEditarPlatillo" @did-dismiss="mostrarEditarPlatillo = false">
            <div class="modal-container">
                <ion-card class="form-card">
                    <ion-card-header>
                        <ion-card-title>Editar Platillo</ion-card-title>
                    </ion-card-header>
                    <ion-card-content>
                        <form @submit.prevent="guardarCambiosPlatillo">
                            <ion-input
                                v-model="editNombrePlatillo"
                                type="text"
                                placeholder="Nombre del platillo"
                                required
                            />
                            <ion-input
                                v-model="editRellenoPlatillo"
                                type="text"
                                placeholder="Relleno del platillo"
                                required
                            />
                            <ion-input
                                v-model="editCubiertoPlatillo"
                                type="text"
                                placeholder="Cubierto del platillo"
                                required
                            />
                            <ion-input
                                v-model="editPrecioPlatillo"
                                type="number"
                                placeholder="Precio del platillo"
                                required
                            />
                            <ion-input
                                type="file"
                                accept="image/*"
                                @change="seleccionarImagenEditar"
                                required
                            />
                            <ion-button type="submit">Guardar Cambios</ion-button>
                            <ion-button type="button" @click="mostrarEditarPlatillo = false">Cancelar</ion-button>
                        </form>
                        <div v-if="mensaje" class="success-message">{{ mensaje }}</div>
                    </ion-card-content>
                </ion-card>
            </div>
        </ion-modal>

    </ion-page>
</template>


<script setup>
import { ref } from 'vue'
import { onIonViewWillEnter } from '@ionic/vue'
import { IonPage, IonContent, IonButton, IonInput, IonSelect,IonSelectOption, IonModal, IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/vue';
import '../assets/css/Admin.css'
import Navbar from '../components/Navbar.vue'
// para crud de usuarios
import { registrarUsuario, listarUsuarios, borrarUsuario, modificarUsuario } from '@/controllers/UserController';
//para hasheo de contraseñas
import bcrypt from 'bcryptjs';
//para crud de platillos
import { registrarPlatillo, listarPlatillos, borrarPlatillo, modificarPlatillo as actualizarPlatillo } from '@/controllers/PlatilloController';
import { Camera } from '@capacitor/camera'
import { alertController } from '@ionic/vue';
import { SubirImagenCloudinary } from '@/services/cloudinary';

const mostrarFormulario = ref(false)
const cargando = ref(false)
const mostrarEditar = ref(false)
const usuarioEditar = ref(null)
const usuarios = ref([])

//para formulario de registro de usuario
const nuevoNombre = ref('')
const nuevoApellido = ref('')
const nuevoCorreo = ref('')
const nuevoPassword = ref('')
const nuevoRol = ref('')

//para formulario de edicion de usuario
const editNombre = ref('')
const editApellido = ref('')
const editCorreo = ref('')
const editPassword = ref('')
const editRol = ref('')

const mensaje = ref('')

//para formulario de platillos
const platillos = ref([])
const nombrePlatillo = ref('')
const rellenoPlatillo = ref('')
const cubiertoPlatillo = ref('')
const precioPlatillo = ref('')
const imagenPlatillo = ref(null)
const tomarFoto = async() => {
    const image = await Camera.getPhoto({
        quality:90,
        resultType: 'Uri'
    })
    imagenPlatillo.value = image
}
//para formulario de edicion de platillo
const platilloEditar = ref(null)
const editNombrePlatillo = ref('')
const editRellenoPlatillo = ref('')
const editCubiertoPlatillo = ref('')
const editPrecioPlatillo = ref('')
const editImagenPlatillo = ref('')
const nuevaImagenPlatillo = ref(null)


const mostrarFormularioPlatillo = ref(false)
const mostrarEditarPlatillo = ref(false)

//---------Panel de usuarios----------------
async function cargarUsuarios() {
    usuarios.value = await listarUsuarios()

}

async function guardarUsuario(){
    cargando.value = true
    try{
        const passwordHash = await bcrypt.hash(nuevoPassword.value,10)
        await registrarUsuario({
            Nombre:nuevoNombre.value,
            Apellido:nuevoApellido.value,
            Correo:nuevoCorreo.value,
            Contraseña:passwordHash,
            Rol: nuevoRol.value
        })
        mensaje.value= 'usuario creado correctamente'
        nuevoNombre.value =''
        nuevoApellido.value =''
        nuevoCorreo.value =''
        nuevoPassword.value =''
        nuevoRol.value =''

        await cargarUsuarios()
        mostrarFormulario.value = false

    }
    catch (error){
        mensaje.value = error.message
    }
    finally{
        cargando.value = false
    }
}

async function guardarCambios(){
    try{
        const passwordHash = await bcrypt.hash(editPassword.value, 10)
        await modificarUsuario(
            usuarioEditar.value.id,
            {
                Nombre:editNombre.value,
                Apellido:editApellido.value,
                Correo:editCorreo.value,
                Contraseña:passwordHash,
                Rol: editRol.value
            }
        )
        await cargarUsuarios()
        mostrarEditar.value = false
        mensaje.value = 'usuario modificado correctamente'
    }
    catch (error){
        mensaje.value = error.message
    }
}

async function modificar(usuario) {
    usuarioEditar.value = usuario

    editNombre.value = usuario.Nombre
    editApellido.value = usuario.Apellido
    editCorreo.value = usuario.Correo
    editPassword.value = usuario.Contraseña
    editRol.value = usuario.Rol
    mostrarEditar.value = true
}

async function confirmarEliminar(id){
    const alert = await alertController.create({
        header: 'Eliminar usuario',
        message: '¿Deseas eliminar este usuario?',
        buttons: [
            'Cancelar',
            {
                text: 'Eliminar',
                handler: () => {
                    eliminar(id)
                }
            }
        ]
    })
    await alert.present()
}
async function eliminar(id) {
    try{
        await borrarUsuario(id)
        mensaje.value = 'usuario eliminado correctamente'
        await cargarUsuarios() 
    }
    catch (error){
        mensaje.value = error.message
    }
}


//---------Panel de platillos----------------
function seleccionarImagen(event){
    imagenPlatillo.value = event.target.files[0]
}

function editarPlatillo(platillo) {
    platilloEditar.value = platillo

    editNombrePlatillo.value = platillo.Nombre
    editRellenoPlatillo.value = platillo.Relleno
    editCubiertoPlatillo.value = platillo.Cubierto
    editPrecioPlatillo.value = platillo.Precio
    editImagenPlatillo.value = platillo.Imagen
    mostrarEditarPlatillo.value = true
}

function seleccionarImagenEditar(event){
    nuevaImagenPlatillo.value = event.target.files[0]
}

async function cargarPlatillos() {
    platillos.value = await listarPlatillos()
}

async function guardarPlatillo() {
    try {
        if (!imagenPlatillo.value) {
            throw new Error('Por favor, selecciona una imagen para el platillo.');
        }
        const urlImagen = await SubirImagenCloudinary(imagenPlatillo.value)
        await registrarPlatillo(
            {
                Nombre:nombrePlatillo.value,
                Relleno:rellenoPlatillo.value,
                Cubierto:cubiertoPlatillo.value,
                Precio:Number(precioPlatillo.value),
                Imagen:urlImagen
            }
        )
        mensaje.value = 'platillo creado correctamente'
        await cargarPlatillos()
        nombrePlatillo.value = ''
        rellenoPlatillo.value = ''
        cubiertoPlatillo.value = ''
        precioPlatillo.value = ''
        imagenPlatillo.value = null
        
        mostrarFormularioPlatillo.value = false
    }
    catch (error) {
        mensaje.value = error.message
    }
}

async function guardarCambiosPlatillo() {
    try{
        let imagenFinal = editImagenPlatillo.value
        if (nuevaImagenPlatillo.value) {
            imagenFinal = await SubirImagenCloudinary(nuevaImagenPlatillo.value)
        }
        await actualizarPlatillo(
            platilloEditar.value.id,
            {
                Nombre:editNombrePlatillo.value,
                Relleno:editRellenoPlatillo.value,
                Cubierto:editCubiertoPlatillo.value,
                Precio:Number(editPrecioPlatillo.value),
                Imagen:imagenFinal
            }
        )
        await cargarPlatillos()
        mostrarEditarPlatillo.value = false
        mensaje.value = 'platillo modificado correctamente'
    }
    catch (error) {
        mensaje.value = error.message;
    }
}

async function eliminarPlatillo(id) {
    try{
        await borrarPlatillo(id)
        mensaje.value = 'Platillo eliminado correctamente'
        await cargarPlatillos()
    }
    catch (error) {
        mensaje.value = error.message
    }
}



onIonViewWillEnter(() =>{
    cargarUsuarios()
    cargarPlatillos()
})
</script>