import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { DbBottega } from '@/stores/TabellaStore'
import { useTable } from '@/composable/useTable'
export function TurniGiornataLetturaTs(
  props: {
    IdFasciaOraria: string,
    Data: string
   }
) {

  
  const useStoreCalendario = DbBottega.TabelleBottega('calendario')
  const storeCalendario = useStoreCalendario()
  const { getElenco: DatiCalendario } = storeToRefs(storeCalendario)
  const { elenco: elencoCalendario,
    filtro: filtroCalendario,
    campoFiltro: campoFiltroCalendario,
    modalitaFiltro: modalitaFiltroCalendario,
    filtri: filtriCalendario
   } = useTable(DatiCalendario)

  const useStoreOperatori = DbBottega.TabelleBottega('operatori')
  const storeOperatori = useStoreOperatori()
  const { getElenco: DatiOperatori } = storeToRefs(storeOperatori)

  const {
    elenco: elencoOperatori,
    filtro: filtroOperatori,
    campoFiltro: campoFiltroOperatori,
  } = useTable(DatiOperatori)


/*
  const settoreTrovato = computed(
    () => props.IdFasciaOraria?.find((settore) => props.IdSettore in settore) ?? {},
  )*/
  const NomeOperatore = computed(() => {
    return (IdOperatore: string) => {
      filtroOperatori.value = IdOperatore
      campoFiltroOperatori.value = 'Id'
      return elencoOperatori.value?.find((op) => op.Id === IdOperatore)?.Nome ?? ''
    }
  })

  return {
  elencoCalendario,
  filtroCalendario,
    campoFiltroCalendario,
    modalitaFiltroCalendario,
    filtriCalendario,
  elencoOperatori,
  filtroOperatori,
    campoFiltroOperatori,
  NomeOperatore,
  }
}
