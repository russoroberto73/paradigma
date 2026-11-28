<template>
  <div id="Operatori">
    <Rtable
      :items="Items"
      :pinia="store"
      IdTabella="SettoriGiorno"
      :ProssimoElemento="ProssimoElemento"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { DbBottega } from '@/stores/TabellaStore'
import { useTable } from '@/composable/useTable'
const useStore = DbBottega.TabelleBottega('settorigiorno')

const store = useStore()
const { getElenco: Dati } = storeToRefs(store)

const { elenco, filtro, ordina } = useTable(Dati)

const ProssimoElemento = {
  Id: {
    Type: 'string',
    Value: '-1',
    Prossimo: '0',
  },
  Nome: {
    Type: 'string',
    Value: 'Tabella vuota',
    Prossimo: '',
  },
  Colore: {
    Type: 'string',
    Value: 'Tabella vuota',
  },
  Ore: {
    Type: 'string',
    Value: 'Tabella vuota',
  },
}

const Items = computed(() => {
  if (elenco.value.length === 0) {
    return [ProssimoElemento]
  } else {
    const array = elenco.value.map((item) => {
      return {
        Id: {
          Type: 'string',
          Value: item.Id,
        },
        Nome: {
          Type: 'string',
          Value: item.Nome,
          Valido: true,
        },
        Colore: {
          Type: 'string',
          Value: item.Colore,
          Valido: true,
        },
        Ore: {
          Type: 'string',
          Value: item.Ore,
          Valido: true,
        },
      }
    })
    return array
  }
})
</script>
<style lang="css">
@import 'tailwindcss';
</style>
