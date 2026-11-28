<template>
  <div id="MenuPrincipale">
<button
  @click="Menu = 'Profilazione'"
  :class="Menu === 'Profilazione' ? 'MenuAttivo' + ' ' + ColoriLinkMenu[0] : ColoriLinkMenu[0]"
>
  Profilazione
</button>
<button @click="Menu = 'Calendario'" :class="Menu === 'Calendario' ? 'MenuAttivo'+ ' ' + ColoriLinkMenu[1] : ColoriLinkMenu[1]">Calendario</button>
  </div>
  <div v-if="Menu === 'Profilazione'" id="MenuProfilo" class="SubMenu">
    <RouterLink :class="ColoriLinkMenu[0]" :to="{ name: 'Operatori' }">Operatori</RouterLink>
    <RouterLink :class="ColoriLinkMenu[1]" :to="{ name: 'Utenti' }">Utenti</RouterLink>
    <RouterLink :class="ColoriLinkMenu[2]" :to="{ name: 'Iniziative' }">Attività</RouterLink>
    <RouterLink :class="ColoriLinkMenu[3]" :to="{ name: 'FasceOrarie' }">Fasce Orarie</RouterLink>
  </div>
  <div v-else id="MenuCalendario" class="SubMenu">
    <RouterLink v-for="(link, index) in elenco" :key="String(link.Id)" :class="ColoriLinkMenu[index % ColoriLinkMenu.length]" :to="{ name: 'Calendario', params: { id: String(link.Id) } }">{{link.Nome}}</RouterLink>
  </div>
</template>
<script setup lang="ts">
import { Menu } from '@/assets/config/Menu'

import { storeToRefs } from 'pinia'
import { DbBottega } from '@/stores/TabellaStore'
import { useTable } from '@/composable/useTable'
const useStore = DbBottega.TabelleBottega('iniziative')

const store = useStore()
const { getElenco: Dati } = storeToRefs(store)

  const { elenco, filtro, ordina } = useTable(Dati)
  const ColoriLinkMenu = [
    'bg-blue-100',
    'bg-green-100',
    'bg-yellow-300',
    'bg-red-100',
    'bg-red-400'
]


</script>
