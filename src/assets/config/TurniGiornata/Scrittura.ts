import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { DbBottega } from '@/stores/TabellaStore'
import { useTable } from '@/composable/useTable'
export function TurniGiornataScritturaTs(
  props: {
    Data: string
    IdFasciaOraria: string
  },
) {
  const IdIniziativa = ref('')
  // iniziative
  const useStoreIniziative = DbBottega.TabelleBottega('iniziative')
  const storeIniziative = useStoreIniziative()
  const { getElenco: DatiIniziative } = storeToRefs(storeIniziative)

  const {
    elenco: elencoIniziative,
    filtro: filtroIniziative,
    campoFiltro: campoFiltroIniziative,
    tipoFiltro: tipoFiltroIniziative,
  } = useTable(DatiIniziative)

  // OPERATORI1
  const useStoreOperatori = DbBottega.TabelleBottega('operatori')
  const storeOperatori = useStoreOperatori()
  const { getElenco: DatiOperatori } = storeToRefs(storeOperatori)
  const {
    elenco: elencoOperatori,
    filtro: filtroOperatori,
    campoFiltro: campoFiltroOperatori,
    tipoFiltro: tipoFiltroOperatori,
  } = useTable(DatiOperatori)

  // CALENDARIO
  const useStoreCalendario = DbBottega.TabelleBottega('calendario')
  const storeCalendario = useStoreCalendario()
  const { getElenco: DatiCalendario } = storeToRefs(storeCalendario)

  const {
    elenco: elencoCalendario,
    filtro: filtroCalendario,
    campoFiltro: campoFiltroCalendario,
    tipoFiltro: tipoFiltroCalendario
  } = useTable(DatiCalendario)

  const CheckedOperatore = computed(() => (IdOperatore: string) => {
  const trovato = elencoCalendario.value.find(item =>
    String(item.IdFasciaOraria) === String(props.IdFasciaOraria) &&
    String(item.IdOperatore) === IdOperatore &&
    String(item.IdIniziative) === IdIniziativa.value
  )
  return trovato !== undefined
})
  const Aggiungi = (IdOperatore: string, checked: boolean) => {
    //console.log('Aggiungi', IdOperatore, checked)
    const Payload = {
      Data: props.Data,
      IdIniziative: IdIniziativa.value,
      IdFasciaOraria: props.IdFasciaOraria,
      IdOperatore
    }
    //console.log('Payload', IdIniziativa.value)
    //storeCalendario.Elimina("-P7LylJUS-IlcZrlrqyc",)
    if (checked) {
      storeCalendario.Aggiungi(Payload)
    } else {
      const entryToDelete = elencoCalendario.value.find((entry) =>
        entry.Data === props.Data &&
        entry.IdIniziative === IdIniziativa.value &&
        entry.IdFasciaOraria === props.IdFasciaOraria &&
        entry.IdOperatore === IdOperatore
      )
      //console.log('entryToDelete', entryToDelete)
      storeCalendario.Elimina(typeof entryToDelete?.Id === 'string' ? entryToDelete.Id : '')
    }
  }

  return {
    CheckedOperatore,
    Aggiungi,
    elencoIniziative,
    filtroIniziative,
    campoFiltroIniziative,
    tipoFiltroIniziative,
    elencoOperatori,
    filtroOperatori,
    campoFiltroOperatori,
    tipoFiltroOperatori,
    elencoCalendario,
    filtroCalendario,
    campoFiltroCalendario,
    tipoFiltroCalendario,
    IdIniziativa
  }
}
