<template>
  <ion-page>
    <Navbar/>
    <ion-content class="ion-padding">
      <div class="titulo-container">
        <h1>Selecciona una mesa</h1>
      </div>
      <ion-grid>
        <ion-row>
          <ion-col v-for="mesa in mesas" :key="mesa.id" size="12" size-md="6" size-lg="4">
            <ion-card class="mesa-card" button @click="seleccionarMesa(mesa)">
              <ion-card-header>
                <ion-card-title>mesa{{ mesa.numero }}</ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <ion-chip :color="mesa.estado === 'Disponible'? 'success' :'danger'">
                  <ion-label>{{ mesa.estado }}</ion-label>
                </ion-chip>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>
      </ion-grid>
    </ion-content>
  </ion-page>
</template>
<script setup>
  import '../assets/css/menu.css'
  import { IonPage, IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonChip, IonLabel } from '@ionic/vue'
  import Navbar from '../components/Navbar.vue'
  import { useRouter } from 'vue-router';
  import { ref } from 'vue';

  const router = useRouter();
  const mesas = ref ([
    { id: 1, numero: 1, estado: 'Disponible'},
    { id: 2, numero: 2, estado: 'Disponible'},
    { id: 3, numero: 3, estado: 'Disponible'},
    { id: 4, numero: 4, estado: 'Disponible'},
    { id: 5, numero: 5, estado: 'Disponible'},
    { id: 6, numero: 6, estado: 'Disponible'},
  ])

  function seleccionarMesa(mesa){
    router.push({
      name: 'menu',
      query:{ mesa:mesa.numero}
    })
  }

</script>

