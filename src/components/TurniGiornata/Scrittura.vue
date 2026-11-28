<template>
  <div class="hidden">{{ props.Data }} - {{ ParamId }}</div>
  <div v-for="operatore in getElencoOperatori" :key="operatore.Id">
    <input type="checkbox" @click="Aggiungi(operatore.Id, ($event.target as HTMLInputElement).checked)"
      :checked="CheckedOperatore(operatore.Id)" />
    {{ operatore.Nome }}
  </div>
</template>

<script setup lang="ts">
  import { computed, onMounted, ref, watch } from 'vue'
  import { useRoute } from 'vue-router'
  import { TurniGiornataScritturaTs } from '@/assets/config/TurniGiornata/Scrittura'

  const route = useRoute()
  const ParamId = computed(() => String(route.params.id ?? ''))

  const props = defineProps<{
    Data: string
    IdFasciaOraria: string
  }>()

  const getElencoOperatori = ref<{ Id: string; Nome: unknown }[]>([])

  const {
    IdIniziativa,
    Aggiungi,
    CheckedOperatore,
    elencoOperatori,
    filtroCalendario,
    campoFiltroCalendario,
    tipoFiltroCalendario,
    filtroIniziative,
    campoFiltroIniziative,
    tipoFiltroIniziative,
  } = TurniGiornataScritturaTs(props)

  onMounted(() => {
    IdIniziativa.value = ParamId.value

    campoFiltroCalendario.value = 'Data'
    filtroCalendario.value = props.Data
    tipoFiltroCalendario.value = 'equals'

    campoFiltroIniziative.value = 'Id'
    filtroIniziative.value = ParamId.value
    tipoFiltroIniziative.value = 'equals'
  })

  watch(
    [ParamId, elencoOperatori],
    ([id, operatori]) => {
      IdIniziativa.value = id
      campoFiltroCalendario.value = 'Data'
      filtroCalendario.value = props.Data
      tipoFiltroCalendario.value = 'equals'

      campoFiltroIniziative.value = 'Id'
      filtroIniziative.value = ParamId.value
      tipoFiltroIniziative.value = 'equals'

      getElencoOperatori.value = operatori
        .filter(
          op => Array.isArray(op.IdIniziative) && op.IdIniziative.includes(id),
        )
        .map(op => ({
          Id: String(op.Id),
          Nome: op.Nome,
        }))
    },
    { immediate: true, deep: true },
  )
</script>
