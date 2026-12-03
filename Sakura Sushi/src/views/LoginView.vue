<template>
  <ion-page>
    <ion-content :fullscreen="true" class="ion-padding">
      <div class="login-container">
        <ion-card class="login-card">
          <ion-card-header>
            <ion-card-title>Sakura Sushi</ion-card-title>
            <ion-card-subtitle>Inicio de Sesión</ion-card-subtitle>
          </ion-card-header>
          <ion-card-content>
            <form @submit.prevent="login">
              <ion-input
                clear-input="true"
                v-model="correo"
                type="email"
                inputmode="email"
                autocomplete="email"
                label="Correo"
                label-placement="floating"
                fill="outline"
                placeholder="Correo electrónico"
                required
              />

              <ion-input
                clear-input="true"
                v-model="password"
                :type="mostrarPassword ? 'text' : 'password'"
                inputmode="text"
                autocomplete="current-password"
                label="Contraseña"
                label-placement="floating"
                fill="outline"
                placeholder="Contraseña"
                required
              />

              <div v-if="error" class="error-message">{{ error }}</div>
              <div v-if="mensaje" class="success-message">{{ mensaje }}</div>
              <ion-button type="button" fill="clear" class="registro-link" @click="router.push('/Registro')">¿No tienes cuenta? Regístrate</ion-button>
              <ion-button type="submit" expand="block" class="login-button" :disabled="cargando">Iniciar Sesión</ion-button>
            </form>
          </ion-card-content>
        </ion-card>
      </div>
      <ion-loading :is-open="cargando" message="Iniciando sesión..." />
    </ion-content>
  </ion-page>
</template>

<script setup>
import { ref } from 'vue'
import '../assets/css/login.css'
import {IonPage, IonContent, IonButton, IonInput, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle,IonCardContent, IonLoading, IonIcon } from '@ionic/vue';
import {validarCorreo, validarPassword, autenticarUsuario} from '../controllers/AuthController.js'
import { useRouter } from 'vue-router'
import { Preferences } from '@capacitor/preferences';
//import { eyeOutline, eyeOffOutline } from 'ionicons/icons';

const router = useRouter()

const cargando = ref(false)

const correo = ref('')
const password = ref('')
const mostrarPassword = ref(false)
const error = ref('')
const mensaje = ref('')

const irAdmin = async() => {
  await Preferences.set({ key: 'usuario', value: JSON.stringify({ Rol: 'Administrador' }) })
  router.replace('/Admin')
}

const login = async() => {
  /*wait Preferences.set({ key: 'usuario', value: JSON.stringify({ Rol: 'Administrador' }) })
  router.replace('/Admin')*/
  error.value = ''
  mensaje.value = ''
  if (!validarCorreo(correo.value.trim())) {
    error.value = 'Correo inválido'
    return
  }
  if (!validarPassword(password.value)) {
    error.value = 'Contraseña inválida'
    return
  }
  cargando.value = true
  try{
    const correoLimpio=correo.value.trim().toLowerCase();
    const resultado=await autenticarUsuario(correoLimpio, password.value)
      if (!resultado.success) {
        error.value = resultado.message
        return
      }
      mensaje.value = 'Usuario autenticado correctamente'
      await Preferences.set({ key: 'usuario', value: JSON.stringify(resultado.usuario) })
      switch (resultado.usuario.Rol) {
        case 'Cocina':
          console.log('Redirigiendo a Cocina')
          router.replace('/Cocina')
          break
        case 'Mesero':
          router.replace('/Mesero')
          break
        case 'Administrador':
          router.replace('/Admin')
          break
        default:
          console.error('Rol de usuario desconocido:', resultado.usuario.Rol)
          error.value = 'Rol de usuario desconocido'
      }
  }
  catch(err){
    error.value = 'Error al iniciar sesión'
    console.error(err)
  }
  finally{
    cargando.value = false
  }
}
/*prueba de conección firebase
import {obtenerUsuarios} from '../controllers/AuthController.js'
obtenerUsuarios();*/
</script>

