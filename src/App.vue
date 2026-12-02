<template>
  <div id="App">
    <header>
      <h1 id="TitoloApp">Paradigma</h1>
    </header>
    <div id="Menu">
      <Menu /> 
    </div>
    <RouterView />
  </div>
</template>

<script setup lang="ts">
import { Menu, Inizializza } from '@/assets/config/App'
  Inizializza()

/**
 * Utenti: Nome, Cognome, Codice fiscale, indirizzo
 * Operatori: Nome, Cognome,  Attività più scelte
 * Attività(Iniziative): Nome (centro diurno capolavoro, centro diurno barattolo, educativa territoriale, casa di Mara, casa di Villarbasse)
 *
 * Calendario per ogni attività con trasporto 2 turni solo dei centri diurni
 * Il calendario mettere solo gli operatori
 *
 *
 * utenti: Nome, Cognome, Codice fiscale, indirizzo
 * operatori: Nome, Cognome, Attività più scelte
 * iniziative: Nome (centro diurno capolavoro, centro diurno barattolo, educativa territoriale, casa di Mara, casa di Villarbasse)
 * fasceorarie: Nome, Ora Inizio, Ora Fine
 * iniziativa_fasceorarie: IdIniziativa, IdFasciaOraria
 *
 * calendario: IdOperatore, IdIniziativa, Data
 */
</script>
