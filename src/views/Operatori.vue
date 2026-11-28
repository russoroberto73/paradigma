<template>
  <div id="Operatori">
    <Rtable :items="Items" :pinia="store" IdTabella="Operatori" :ProssimoElemento="ProssimoElemento" />
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import { storeToRefs } from 'pinia'
  import { DbBottega } from '@/stores/TabellaStore'
  import { useTable } from '@/composable/useTable'
  const useStore = DbBottega.TabelleBottega('operatori')

  const store = useStore()
  const { getElenco: Dati } = storeToRefs(store)

  const { elenco, filtro, ordina } = useTable(Dati)


  const ChckboxIniziative = computed(() => {
    const useStore = DbBottega.TabelleBottega('iniziative')

    const store = useStore()
    const { getElenco: Dati } = storeToRefs(store)

    const { elenco } = useTable(Dati)
    return elenco.value.map((item) => ({
      text: item.Nome,
      value: item.value,
      Id: item.Id,
    }))
  })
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
    },
    IdIniziative: {
      Type: 'checkbox',
      Etichetta: 'Attività',
      Value: [],
      Array: ChckboxIniziative.value,
    }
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
          },
          IdIniziative: {
            Type: 'checkbox',
            Etichetta: 'Attività',
            Value: item.IdIniziative,
            Array: ChckboxIniziative.value,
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
