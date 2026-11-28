
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { DbBottega } from '@/stores/TabellaStore'
import { useTable } from '@/composable/useTable'

import TurniLettura from '@/components/TurniGiornata/Lettura.vue'
import TurniScrittura from '@/components/TurniGiornata/Scrittura.vue'

export function TurniGiornataDellaSettimanaTs(
  props: { IdAttivita: unknown }
) {

  // OPERATORI
  /*
  const useStoreOperatori = DbBottega.TabelleBottega('operatori')
  const storeOperatori = useStoreOperatori()
  const { getElenco: DatiOperatori } = storeToRefs(storeOperatori)

  const { elenco: elencoOperatori } = useTable(DatiOperatori)
*/
  // CALENDARIO
  const useStoreCalendario = DbBottega.TabelleBottega('calendario')
  const storeCalendario = useStoreCalendario()
  const { getElenco: DatiCalendario } = storeToRefs(storeCalendario)

  const {
    elenco: elencoCalendario,
    filtro: filtroCalendario,
    campoFiltro: campoFiltroCalendario
  } = useTable(DatiCalendario)

  // Iniziative
  const useStoreIniziative = DbBottega.TabelleBottega('iniziative')
  const storeIniziative = useStoreIniziative()
  const { getElenco: DatiIniziative } = storeToRefs(storeIniziative)
  const { elenco: elencoIniziative, filtro: filtroIniziative, campoFiltro: campoFiltroIniziative } = useTable(DatiIniziative)

  // FasceOrarie
  const useStoreFasceOrarie = DbBottega.TabelleBottega('fasceorarie')
  const storeFasceOrarie = useStoreFasceOrarie()
  const { getElenco: DatiFasceOrarie } = storeToRefs(storeFasceOrarie)
  const { elenco: elencoFasceOrarie } = useTable(DatiFasceOrarie)

  // STATO LOCALE
  const Obj = ref<Record<string, any>>({})
  const Lettura = ref(true)
  const CalendarioOperatori = computed(() =>
    elencoCalendario.value.filter(cal =>
      String(cal.Iniziative ?? '').includes(
        String(props.IdAttivita)
      )
    )
  )

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IdSettori: any = () => {
    const ids = elencoCalendario.value[0]?.IdSettori
    return Array.isArray(ids) ? (ids as string[]) : []
  }

  const Aggiungi = () => {
    // Implementazione della funzione Aggiungi
  }
  const Elimina = () => {
    const id = elencoCalendario.value[0]?.Id
    if (typeof id !== 'string') return

    ///console.log('Elimina clicked', id)
    storeCalendario.Elimina(id) // Assuming the store has an 'elimina' method to remove an item by Id
  }

  return {
    elencoCalendario,
    filtroCalendario,
    campoFiltroCalendario,
    elencoFasceOrarie,
    elencoIniziative,
    filtroIniziative,
    campoFiltroIniziative,
    Obj,
    Lettura,
    CalendarioOperatori,
    IdSettori,
    Aggiungi,
    TurniLettura,
    TurniScrittura,
    Elimina
  }
}
import "@/assets/styles/TurniGiornataDellaSettimana.css"
