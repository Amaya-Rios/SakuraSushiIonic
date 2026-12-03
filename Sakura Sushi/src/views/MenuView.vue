<template>
    <ion-page>
        <Navbar />
        <ion-content class="ion-padding">
            <div class="menu-container">
                <div class="productos">
                    <div class="productos-grid">
                        
                        <ion-card v-for="producto in productos" :key="producto.id">
                        <img :src="producto.Imagen" :alt="producto.Nombre" />
                        <ion-card-header>
                            <ion-card-title>{{ producto.Nombre }}</ion-card-title>
                        </ion-card-header>
                        <ion-card-content>
                            <p><strong>Por dentro:</strong> {{ producto.Relleno }}</p>
                            <p><strong>Por fuera:</strong> {{ producto.Cubierto }}</p>
                            <p class="precio">${{ producto.Precio}}</p>
                            <ion-button @click="agregarAlPedido(producto)">Agregar al pedido</ion-button>
                        </ion-card-content>
                        </ion-card>
                    </div> 
                </div>
                <!-- Orden de platillos -->
                <aside class="pedido">
                    <h2>Orden mesa {{ mesaSeleccionada }}</h2>
                    <ion-list v-if="Pedido.length > 0">
                        <ion-item v-for="item in Pedido" :key="item.id">
                            <ion-label>
                                <h3>{{ item.Nombre }}</h3>
                            </ion-label>
                            <ion-button size="small" color="warning" @click="disminuirCantidad(item.id)">-</ion-button>
                            <p>{{ item.Cantidad }}</p>
                            <ion-button size="small" color="success" @click="aumentarCantidad(item.id)">+</ion-button>
                            <ion-button size="small" color="danger" @click="eliminarDelPedido(item.id)">Eliminar</ion-button>
                            <p>${{ item.Precio * item.Cantidad }}</p>
                        </ion-item>
                    </ion-list>
                    <p v-else> Sin platillos agregados</p>
                    <hr/>
                    <h3>Total: ${{ total }}</h3>
                    <ion-button expand="block" color="primary" v-if="Pedido.length > 0" @click="enviarPedido">Enviar Pedido</ion-button>
                </aside>
            </div>

            <ion-toast :is-open="mostrarToast" message="Pedido enviado a cocina" duration="2000" color="success" @did-dismiss="mostrarToast = false"/>
        </ion-content>
    </ion-page>
</template>

<script setup>
import {ref, onMounted, computed} from 'vue'
import Navbar from '../components/Navbar.vue'
import {IonPage, IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonButton, IonList, IonItem, IonLabel} from '@ionic/vue'
import '../assets/css/menu.css'
import { listarPlatillos } from '@/controllers/PlatilloController.js'
import { useRoute } from 'vue-router'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '@/config/firebase.js'

const route = useRoute()
const mesaSeleccionada = ref(route.query.mesa)
const productos = ref([])

async function cargarPlatillos() {
    try{
        productos.value = await listarPlatillos()
    }
    catch(error){
        console.error('Error al cargar platllos:', error)
    }
}

/*//prueba para ver funcionalidad
import SushiSalmon from '../assets/image/SushiSalmon.jpg'
import SushiAtun from '../assets/image/SushiAtun.jpg'
import SushiAguacate from '../assets/image/SushiAguacate.jpg'
const productos = ref([
    { id: 1, Nombre: 'Sushi de Salmón', Relleno: 'queso crema y pepino', Cubierto: 'salmón fresco', Precio: 80, imagen: SushiSalmon },
    { id: 2, Nombre: 'Sushi de Atún', Relleno: 'queso crema y pepino', Cubierto: 'atún fresco', Precio: 80, imagen: SushiAtun },
    { id: 3, Nombre: 'Sushi de Aguacate', Relleno: 'queso crema y pepino', Cubierto: 'aguacate', Precio: 80, imagen: SushiAguacate },
])*/
const mostrarToast = ref(false)

const Pedido = ref([])

const agregarAlPedido = (producto) => {
    const existente = Pedido.value.find(
        item => item.id === producto.id
    )
    if (existente){
        existente.Cantidad++
    }
    else{
        Pedido.value.push({...producto, Cantidad: 1})
    }
}

const aumentarCantidad = (id) => {
    const item = Pedido.value.find(
        producto => producto.id === id
    )
    if (item){
        item.Cantidad++
    }
}

const disminuirCantidad = (id) => {
    const item = Pedido.value.find(
        producto => producto.id === id
    )
    if (item){
        if (item.Cantidad > 1){
            item.Cantidad--
        }
        else{
            eliminarDelPedido(id)
        }
    }
}

const eliminarDelPedido = (id) => {
    Pedido.value = Pedido.value.filter(item => item.id !==id)
}
const total = computed (() => {
    return Pedido.value.reduce((suma, item) => suma + (item.Precio * item.Cantidad), 0)
})

const enviarPedido = async () =>{
    try{
        await addDoc(collection(db, "Pedidos"),{
            Mesa: mesaSeleccionada.value,
            Platillos: Pedido.value,
            Total: total.value,
            Estado: 'Pendiente',
            Fecha: serverTimestamp()
        })
        Pedido.value = []
        mostrarToast.value = true
    }catch (error){
        console.error(error)
    }
           
}

onMounted(() => {
    cargarPlatillos()
})


</script>