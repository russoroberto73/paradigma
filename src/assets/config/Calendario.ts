
import { ref, computed } from 'vue'
import TurniGiornataDellaSetttimana from '@/components/TurniGiornataDellaSetttimana.vue'
import { storeToRefs } from 'pinia'
import { DbBottega } from '@/stores/TabellaStore'
import { useTable } from '@/composable/useTable'
import '@/assets/styles/Calendario.css'

export function CalendarioTs(ParamId: string) {

  const useStoreIniziative = DbBottega.TabelleBottega('iniziative')
  const storeIniziative = useStoreIniziative()
  const { getElenco: DatiIniziative } = storeToRefs(storeIniziative)
  const { elenco: elencoIniziative } = useTable(DatiIniziative)

  const useStoreCalendario = DbBottega.TabelleBottega('calendario')
  const storeCalendario = useStoreCalendario()
  const { getElenco: elencoCalendario } = storeToRefs(storeCalendario)

  const GiorniZoom = ref<string[]>([])
  const Obj = ref<Record<string, string | Record<string, boolean>>>({})
  const Giorni = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Dom']
  const DateZoomDaVisualizzare = ref<string[]>([])

  const TitoloCalendario = ref('')
  const DataOggi = new Date()
  const Mese = ref(DataOggi.getMonth())
  const Anno = ref(DataOggi.getFullYear())

  const Iniziativa = ref(elencoIniziative.value.find((item) => item.Id === ParamId) ?? '')


  const NomeMese = computed(() =>
    new Date(Anno.value, Mese.value, 1)
      .toLocaleDateString('it-IT', { month: 'long' })
  )

  const ComponiData = computed(() => {
    return (giorno: number | null | undefined) =>
      String(giorno).padStart(2, '0') +
      '/' +
      String(Mese.value + 1).padStart(2, '0') +
      '/' +
      Anno.value
  })

  const Settimane = computed(() => {
    const PrimoGiorno = new Date(Anno.value, Mese.value, 1).getDay()
    const Offset = (PrimoGiorno + 6) % 7
    const NumeroGiorni = new Date(Anno.value, Mese.value + 1, 0).getDate()

    const Celle: (number | null)[] = [
      ...Array(Offset).fill(null),
      ...Array.from({ length: NumeroGiorni }, (_, i) => i + 1),
    ]

    while (Celle.length % 7 !== 0) {
      Celle.push(null)
    }

    const settimane = []

    for (let i = 0; i < Celle.length; i += 7) {
      settimane.push(Celle.slice(i, i + 7).slice(0, 5))
    }

    return settimane
  })

  const CambiaMese = (incremento: number) => {
    const Data = new Date(Anno.value, Mese.value + incremento, 1)
    Mese.value = Data.getMonth()
    Anno.value = Data.getFullYear()
  }

  const Zoom = (settimana: (number | null)[]) => {
    const ArrayGiorni: string[] = []

    settimana.forEach((giorno, index) => {
      if (giorno !== null && index < 5) {
        const giornoFormattato = String(giorno).padStart(2, '0')
        const Data = `${giornoFormattato}/${Mese.value + 1}/${Anno.value}`

        if (index === 0) {
          Obj.value = { Data }

          const DataArchiviata = elencoCalendario.value.find(
            (item: any) => item.Data === Data
          )

          if (DataArchiviata) {
            Obj.value.Id = String(DataArchiviata.Id)

            Object.entries(DataArchiviata).forEach(([key, value]) => {
              if (key !== 'Data' && key !== 'Id' && value !== '') {
                const ids = String(value).split(',')
                Obj.value[key] = Object.fromEntries(
                  ids.map(id => [id.trim(), true])
                )
              }
            })
          }
        }

        ArrayGiorni.push(Data)
      }
    })

    GiorniZoom.value = ArrayGiorni
    DateZoomDaVisualizzare.value = ArrayGiorni[0]
      ? [ArrayGiorni[0]]
      : []
  }

  const DataPresente = (data: string = String(Obj.value.Data ?? '')) => {
    const iniziativa = Iniziativa.value
    if (typeof iniziativa === 'string' || !('Id' in iniziativa)) {
      return false
    }

    //console.log(Iniziativa.value)
    return elencoCalendario.value.some(item => {
      //console.log(item.Data, data, item.IdIniziative, Iniziativa.value)
      return item.Data === data && item.IdIniziative === iniziativa.Id
    })
  }

  const Elimina = () => {
    elencoCalendario.value?.forEach(item => {
      if (typeof item?.Id === 'string') {
        storeCalendario.Elimina(item.Id)
      }
    })
    // storeCalendario.Elimina(Id)
  }

  return {
    TitoloCalendario,
    elencoIniziative,
    GiorniZoom,
    Obj,
    Giorni,
    DateZoomDaVisualizzare,
    Anno,
    Iniziativa,
    NomeMese,
    ComponiData,
    Settimane,
    CambiaMese,
    Zoom,
    DataPresente,
    elencoCalendario,
    Elimina,
    TurniGiornataDellaSetttimana,
  }
}
