<template>
  <div id="Utenti">
    <Rtable :items="Items" :pinia="store" IdTabella="Utenti" :ProssimoElemento="ProssimoElemento" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { DbBottega } from '@/stores/TabellaStore'
import { useTable } from '@/composable/useTable'
const useStore = DbBottega.TabelleBottega('utenti')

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
  Cognome: {
    Type: 'string',
    Value: 'Tabella vuota',
    Valido: false
  },
  CodiceFiscale: {
    Type: 'string',
    Value: 'Tabella vuota',
  },
  Indirizzo: {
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
        Cognome: {
          Type: 'string',
          Value: item.Cognome,
          Valido: false,
        },
        CodiceFiscale: {
          Type: 'string',
          Value: item.CodiceFiscale,
        },
        Indirizzo: {
          Type: 'string',
          Value: item.Indirizzo,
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
