<template>
    <ion-header>
        <ion-toolbar>
            <ion-buttons slot="start">
                <img class="logo" src="https://res.cloudinary.com/dqhohmknq/image/upload/v1786161957/logo_mdcl4k.png" alt="Logo Sakura Sushi" />
            </ion-buttons>

            <ion-title>{{ tituloPagina }}</ion-title>
            <ion-buttons slot="end">
                <ion-button v-if="usuario?.Rol === 'Mesero' && route.name !== 'menu'" @click="router.push('/Mesero')">Mesas</ion-button>
                <ion-button v-if="usuario?.Rol === 'Mesero' && route.name !== 'mesero'" @click="router.push('/Menu')">Menú</ion-button>
                <ion-button fill="clear" color="light" @click="logout"><ion-icon slot="icon-only" :icon="logOutOutline"></ion-icon></ion-button>
            </ion-buttons>
        </ion-toolbar>
    </ion-header>
</template>
<script setup>
import '../assets/css/Navbar.css'
import { useRouter, useRoute } from 'vue-router'
import { computed, ref, onMounted } from 'vue'
import { Preferences } from '@capacitor/preferences';
import { IonHeader, IonToolbar, IonButtons, IonButton, IonTitle, IonIcon } from '@ionic/vue';
import { logOutOutline } from 'ionicons/icons'

const router = useRouter()
const route = useRoute()
const usuario = ref(null)
onMounted(async () => {
    const { value } = await Preferences.get({ key: 'usuario' });
    usuario.value = value ? JSON.parse(value) : null;
})

const tituloPagina = computed (() => {
    switch(route.name){
        case 'admin': return 'Panel de Administración'
        case 'mesero': return 'Órdenes'
        case 'menu': return 'Menú'
        case 'cocina': return 'Cocina'
        default: return 'Sakura Sushi'
    }
})

async function logout(){
    await Preferences.remove({ key: 'usuario' });
    router.replace('/')
}
</script>
