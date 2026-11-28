<template>
  <div id="Operatori">
    <Rtable
      :items="Items"
      :pinia="store"
      IdTabella="Atttività"
      :ProssimoElemento="ProssimoElementoIniziativa"
    />
  </div>
  <div id="FasceOrarie" class="hidden">
    <div v-for="(fascia, index) in Items" :key="index">
      {{ fascia.Nome.Value }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { DbBottega } from '@/stores/TabellaStore'
import { useTable } from '@/composable/useTable'

const useStoreIniziative = DbBottega.TabelleBottega('iniziative')
const store = useStoreIniziative()
const { getElenco: Dati } = storeToRefs(store)
const { elenco: elencoIniziative, filtro, ordina } = useTable(Dati)

const CheckboxFasdceOrarie = computed(() => {
  const useStoreFasceOrarie = DbBottega.TabelleBottega('fasceorarie')
  const storeFasceOrarie = useStoreFasceOrarie()
  const { getElenco: DatiFasceOrarie } = storeToRefs(storeFasceOrarie)
  const { elenco: elencoFasceOrarie } = useTable(DatiFasceOrarie)
  return elencoFasceOrarie.value.map((item) => ({
    text: item.Nome,
    value: item.value,
    Id: item.Id
  }))
})

const ProssimoElementoIniziativa = {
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
  IdFasceOrarie: {
    Type: 'checkbox',
    Etichetta: 'Fasce Orarie',
    Value: [],
    Ordine: true,
    Array: CheckboxFasdceOrarie.value,
  },
}

const Items = computed(() => {
  if (elencoIniziative.value.length === 0) {
    return [ProssimoElementoIniziativa]
  } else {
    const array = elencoIniziative.value.map((item) => {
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
        IdFasceOrarie: {
          Type: 'checkbox',
          Etichetta: 'Fasce Orarie',
          Value: item.IdFasceOrarie,
          Ordine: true,
          Array: CheckboxFasdceOrarie.value,
          Class: 'w-[400px]'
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
