<template>
  <div id="Lettura" v-if="elencoCalendario[0] !== undefined">
    <div v-for="item in elencoCalendario" :key="String(item.Id)">
      <div class="my-1 pl-2 bg-blue-200">
        {{ NomeOperatore(item.IdOperatore as string) }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
  import { onMounted, watch, computed } from 'vue'
  import { useRoute } from 'vue-router'
  import { TurniGiornataLetturaTs } from '@/assets/config/TurniGiornata/Lettura'

  const props = defineProps<{
    IdFasciaOraria: string
    Data: string
  }>()

    const route = useRoute()
  const ParamId = computed(() => String(route.params.id ?? ''))

  const {
    elencoCalendario,
    modalitaFiltroCalendario,
    filtriCalendario,
    NomeOperatore,
    elencoOperatori,
    filtroOperatori,
    campoFiltroOperatori
  } = TurniGiornataLetturaTs(props)

  onMounted(() => {
    //console.log('Props:', props)
    //console.log('lettura')
    modalitaFiltroCalendario.value = 'filtroAnd'
    filtriCalendario.value = [{ campo: 'Data', valore: props.Data, tipo: 'equals' }, { campo: 'IdFasciaOraria', valore: props.IdFasciaOraria, tipo: 'equals' }, { campo: 'IdIniziative', valore: ParamId.value, tipo: 'equals' }]
  })

  watch(
    ParamId,
    (id) => {
      //console.log('ParamId changed:', id)
      modalitaFiltroCalendario.value = 'filtroAnd'
      filtriCalendario.value = [{ campo: 'Data', valore: props.Data, tipo: 'equals' }, { campo: 'IdFasciaOraria', valore: props.IdFasciaOraria, tipo: 'equals' }, { campo: 'IdIniziative', valore: ParamId.value, tipo: 'equals' }]
    },
    { immediate: true },
  )

</script>

<style scoped>
  @import '@/assets/styles/main.css';

  #Lettura {
    @apply py-1 bg-white;
  }
</style>
