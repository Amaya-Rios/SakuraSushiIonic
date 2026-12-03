<template>
    <ion-page>
        <ion-content class="ion-padding">
            <div class="login-container">
                <ion-card class="login-card">
                    <ion-card-header>
                        <ion-card-title>Registro de usuario</ion-card-title>
                    </ion-card-header>
                    <ion-card-content>
                        <form @submit.prevent="registrarUsuario">
                            <ion-input
                                v-model="nuevoNombre"
                                type="text"
                                placeholder="Nombre"
                                required
                            />
                            <ion-input
                                v-model="nuevoApellido"
                                type="text"
                                placeholder="Apellido"
                                required
                            />
                            <ion-input
                                v-model="nuevoCorreo"
                                type="email"
                                placeholder="Correo electrónico"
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
                                <ion-select-option value="Administrador">Administrador</ion-select-option>
                                <ion-select-option value="Mesero">Mesero</ion-select-option>
                                <ion-select-option value="Cocina">Cocina</ion-select-option>
                            </ion-select>
                            <div v-if="error" class="error-message">{{ error }}</div>
                            <div v-if="mensaje" class="success-message">{{ mensaje }}</div>
                            <ion-button type="button" fill="clear" class="registro-link" @click="router.push('/')">¿Tienes cuenta? Inicia sesión</ion-button>
                            <p class="registro-link" @click="mostrarAviso = true">Aviso de Privacidad</p>
                            <ion-button type="submit" expand="block" class="register-button" :disabled="cargando">
                                Registrar usuario
                            </ion-button>
                        </form>
                    </ion-card-content>
                </ion-card>
            </div>
        </ion-content>

        <ion-modal class="form-modal" :is-open="mostrarAviso" @did-dismiss= "mostrarAviso = false">
            <div class="modal-content">
                <ion-header>
                    <ion-toolbar>
                        <ion-title>Aviso de Privacidad</ion-title>
                        <ion-buttons slot="end">
                            <ion-button @click="mostrarAviso = false">Cerrar</ion-button>
                        </ion-buttons>
                    </ion-toolbar>
                </ion-header>
                <ion-content class="ion-padding">
                    <p>Sakura Sushi recopila y utiliza los datos personales proporcionados únicamente para la gestión de cuentas, autenticación de usuarios y operación interna del sistema.</p>
                    <p>Los datos no serán compartidos con terceros sin autorizacióndel titular, salvo obligación legal.</p>
                    <p>Al registrarte aceptas el tratamiento de tus datos conforme a este aviso de privacidad.</p>
                </ion-content>
            </div>
        </ion-modal>
    </ion-page>
</template>

<script setup>
import '../assets/css/login.css'
import { ref } from 'vue'
import { IonPage, IonContent, IonInput, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonSelect, IonSelectOption, IonModal, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton } from '@ionic/vue';
import { useRouter } from 'vue-router'
import bcrypt from 'bcryptjs'
import { registrarUsuario as registrarUsuarioDB} from '@/controllers/UserController';

const router = useRouter()
const mostrarAviso = ref(false)
const cargando = ref(false)
const error = ref('')
const mensaje = ref('')

//para formulario de registro de usuario
const nuevoNombre = ref('')
const nuevoApellido = ref('')
const nuevoCorreo = ref('')
const nuevoPassword = ref('')
const nuevoRol = ref('')

async function registrarUsuario(){
    cargando.value = true
    error.value = ''
    mensaje.value = ''

    try{
        const passwordHash = await bcrypt.hash(nuevoPassword.value,10)
        await registrarUsuarioDB({
            Nombre:nuevoNombre.value,
            Apellido:nuevoApellido.value,
            Correo:nuevoCorreo.value.trim().toLowerCase(),
            Contraseña:passwordHash,
            Rol: nuevoRol.value
        })
        mensaje.value= 'usuario creado correctamente'
        nuevoNombre.value =''
        nuevoApellido.value =''
        nuevoCorreo.value =''
        nuevoPassword.value =''
        nuevoRol.value =''
        router.replace('/')
    }
    catch (err){
        error.value = err.message
    }
    finally{
        cargando.value = false
    }
}
</script>