<template>
  <div id="IniziativeFasceOrarie">
      <Rtable
      :items="Items"
      :pinia="store"
      IdTabella="IniziativeFasceOrarie"
      :ProssimoElemento="ProssimoElemento"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { DbBottega } from '@/stores/TabellaStore'
import { useTable } from '@/composable/useTable'

const useStore = DbBottega.TabelleBottega('iniziativefasceorarie')
const store = useStore()
const { getElenco: Dati } = storeToRefs(store)
const { elenco, filtro, ordina } = useTable(Dati)

const ComboFasceOrarie = computed(() => {
  const useStore = DbBottega.TabelleBottega('fasceorarie')

  const store = useStore()
  const { getElenco: Dati } = storeToRefs(store)

  const { elenco } = useTable(Dati)

  return elenco.value.map((item) => {
    return {
      value: item.Id,
      text: item.Nome,
    }
  })
})
const ComboIniziative = computed(() => {
  const useStoreIniziative  = DbBottega.TabelleBottega('iniziative')
  const storeIniziative = useStoreIniziative()
  const { getElenco: DatiIniziative } = storeToRefs(storeIniziative)
  const { elenco: elencoIniziative } = useTable(DatiIniziative)

  return elencoIniziative.value.map((item) => {
    return {
      value: item.Id,
      text: item.Nome,
    }
  })
})

const ProssimoElemento = {
  Id: {
    Type: 'string',
    Value: '-1',
    Prossimo: '0',
  },
  IdIniziativa: {
    Type: 'string',
    Etichetta: 'Iniziativa',
    Value: 'Tabella vuota',
    Array: ComboIniziative.value,
    Prossimo: '',
  },
  IdFasciaOraria: {
    Type: 'select',
    Etichetta: 'Fascia Oraria',
    Value: 'Tabella vuota',
    Array: ComboFasceOrarie.value,
    Valido: false,
  },
  Ordine: {
    Type: 'number',
    Value: 'Tabella vuota',
    Intero: true,
    Valido: true,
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
        IdIniziativa: {
          Type: 'select',
          Etichetta: 'Iniziativa',
          Value: item.IdIniziativa,
          Array: ComboIniziative.value,
        },
        IdFasciaOraria: {
          Type: 'select',
          Etichetta: 'Fascia Oraria',
          Value: item.IdFasciaOraria,
          Array: ComboFasceOrarie.value,
        },
        Ordine: {
          Type: 'number',
          Intero: true,
          Value: item.Ordine,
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
