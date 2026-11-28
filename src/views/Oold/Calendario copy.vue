<template>
  <h1 class="text-2xl font-bold mb-4 text-center">
    {{ elenco.find((item) => item.Id === ParamId)?.Nome ?? '' }}
  </h1>
  <div
    class="w-[1300px] p-2 m-auto"
    :class="typeof Obj.Data === 'string' && Obj.Data.length > 0 ? 'bg-green-700' : ''"
  >
    <template v-if="Obj.Data">
      <div class="bg-green-200 p-3 flex justify-between">
        <div v-for="(giorno, index) in GiorniZoom" :key="index" class="flex items-center gap-2">
          <input
            type="checkbox"
            :checked="DateZoomDaVisualizzare.includes(giorno)"
            @change="
              ($event.target as HTMLInputElement).checked
                ? DateZoomDaVisualizzare.push(giorno)
                : (DateZoomDaVisualizzare = DateZoomDaVisualizzare.filter((g) => g !== giorno))
            "
          />
          <span>{{ giorno }}</span>
        </div>
      </div>
      <div
        v-for="giorno in GiorniZoom.filter((giorno) => DateZoomDaVisualizzare.includes(giorno))"
        :key="giorno"
        class="px-2 bg-white"
      >
        <TurniGiornataDellaSetttimana
          :Data="{
            NomeGiorno: Giorni[GiorniZoom.indexOf(giorno)] ?? '',
            Giorno: giorno ?? '',
          }"
          :IdAttivita="ParamId"
        />
      </div>
    </template>
  </div>
  <div class="w-[1900px] mx-auto bg-white rounded-xl shadow p-4">
    <!-- Intestazione -->
    <div class="flex justify-between items-center mb-5">
      <button @click="CambiaMese(-1)" class="px-3 py-2 rounded hover:bg-gray-100">&lt;</button>

      <h2 class="text-xl font-bold capitalize">{{ NomeMese }} {{ Anno }}</h2>

      <button @click="CambiaMese(1)" class="px-3 py-2 rounded hover:bg-gray-100">&gt;</button>
    </div>
    <!-- Calendario -->
    <table class="w-[1870px] table-fixed border-collapse">
      <thead>
        <tr>
          <th class="w-[90px]">Azione</th>
          <th
            v-for="giorno in Giorni.slice(0, 5)"
            :key="giorno"
            class="border p-2 bg-gray-100 text-center"
          >
            {{ giorno }}
          </th>
        </tr>
      </thead>
      <tbody>
        <template v-for="(settimana, index) in Settimane" :key="index">
          <tr v-if="settimana.filter((g) => g !== null).length > 0">
            <td class="align-middle text-center">
              <button
                class="px-2 py-1 text-white rounded hover:bg-red-600"
                @click="Zoom(settimana)"
                :class="
                  Obj.Data === ComponiData(settimana[0]) && Obj ? 'bg-green-700' : 'bg-blue-800'
                "
              >
                Zoom
              </button>
            </td>
            <td
              colspan="1"
              v-for="(giorno, i) in settimana.slice(0, 5)"
              :key="i"
              class="w-full align-top p-2 text-right"
              :class="
                !giorno ? '!bg-gray-100' : DataPresente(ComponiData(giorno)) ? 'bg-green-700' : ''
              "
            >
              <div class="w-full grid grid-cols-5">
                <div :key="i" style="border-right: 0px solid #000; padding: 0; margin: 0">
                  <span class="font-bold rounded-full p-1 text-xl">{{ giorno }}</span>
                </div>
              </div>
            </td>
          </tr>
        </template>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">

//import { useRoute } from 'vue-router'
import { ref, computed, watch } from 'vue'
//import TurniGiornataDellaSetttimana from '@/components/TurniGiornataDellaSetttimana.vue'
import { storeToRefs } from 'pinia'
import { DbBottega } from '@/stores/TabellaStore'
  //import { useTable } from '@/composable/useTable'

  import { ParamId, elenco, GiorniZoom, Obj, Giorni, DateZoomDaVisualizzare, Anno, Attività, NomeMese, ComponiData, Settimane, CambiaMese, Zoom, DataPresente, TurniGiornataDellaSetttimana } from '@/assets/config/Calendario'
/*const route = useRoute()
const ParamId = computed(() => {
  const id = route.params.id
  return Array.isArray(id) ? (id[0] ?? '') : (id ?? '')
})
const useStore = DbBottega.TabelleBottega('iniziative')
const store = useStore()
const { getElenco: Dati } = storeToRefs(store)
const { elenco, filtro, ordina } = useTable(Dati)
const GiorniZoom = ref<string[]>([])
const useStoreCalendario = DbBottega.TabelleBottega('calendario')
const storeCalendario = useStoreCalendario()
const { getElenco: DatiCalendario } = storeToRefs(storeCalendario)
const Obj = ref<Record<string, string | Record<string, boolean>>>({})
const Giorni = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Dom']
const DateZoomDaVisualizzare = ref<string[]>([])
const DataOggi = new Date()
const Mese = ref(DataOggi.getMonth())
const Anno = ref(DataOggi.getFullYear())
const Attività = ref(elenco.value.find((item) => item.Id === ParamId.value) ?? '')
*/
watch(ParamId, (newParamId) => {
  Attività.value = elenco.value.find((item) => item.Id === newParamId) ?? ''
})
/*
const NomeMese = computed(() =>
  new Date(Anno.value, Mese.value, 1).toLocaleDateString('it-IT', { month: 'long' }),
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
    const settimana = Celle.slice(i, i + 7)
    settimane.push(settimana.slice(0, 5))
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
    if (!(giorno === null) && index < 5) {
      const giornoFormattato = giorno < 10 ? `0${giorno}` : `${giorno}`
      const Data = `${giornoFormattato}/${Mese.value + 1}/${Anno.value}`
      if (index === 0) {
        Obj.value = { Data }
        const DataArchiviata = DatiCalendario.value.find((item: any) => {
          return item.Data === `${giornoFormattato}/${Mese.value + 1}/${Anno.value}`
        })
        if (DataArchiviata) {
          Obj.value['Id'] = String(DataArchiviata['Id'])
          Object.entries(DataArchiviata).forEach(([key, value]) => {
            if (!(key === 'Data' || key === 'Id' || value === '')) {
              const ids = String(value).split(',')
              const risultato = Object.fromEntries(ids.map((id) => [id.trim(), true]))
              Obj.value[key] = risultato
            }
          })
        } else {
          Obj.value = { Data }
        }
      }
      ArrayGiorni.push(Data)
    }
  })
  GiorniZoom.value = ArrayGiorni
  DateZoomDaVisualizzare.value = ArrayGiorni[0] ? [ArrayGiorni[0]] : []
}
const DataPresente = (data: string = String(Obj.value.Data ?? '')) => {
  return DatiCalendario.value.some((item) => {
    return item.Data === data
  })
}*/
</script>
<style lang="css" scoped>
@import 'tailwindcss';

table {
  border-collapse: collapse;
}

th,
td {
  border: 1px solid black;
  padding: 8px;
  text-align: left;
}

.Cella {
  @apply my-3 grid grid-cols-2 gap-2;
}

#zoom td {
  @apply align-top;
}
</style>
