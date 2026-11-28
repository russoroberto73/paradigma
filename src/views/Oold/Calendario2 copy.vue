<template>
  <h1 class="text-2xl font-bold mb-4 text-center">
    {{ typeof Attività === 'string' ? Attività : Attività.Nome }}
  </h1>
  <div class="hidden">
  {{ elenco.find((item) => item.Id === ParamId) ?? '' }}
  </div>
  <div class="hidden">{{ Obj }}</div>
  <table class="w-[1200px] m-auto hidde" id="zoom" v-if="Obj.Data">
    <tr>
      <td>Giorno</td>
      <template v-for="(settori, indexg) in SettoriGiorno" :key="indexg">
        <th :class="Colori[settori]" v-if="TestTrasporto || settori.substring(0, 4) !== 'Giro'">
          {{ settori }}
        </th>
      </template>
      <th>Azione</th>
    </tr>
    <tr
          v-for="(Data, i) in GiorniZoom"
          :key="i">
      <td>
      {{ Data }}<br />{{ Giorni[i] }}
      </td>
      <template v-if="TestTrasporto">
        <td v-for="(settori, indexg) in SettoriGiorno" :key="indexg">
          <div v-if="Lettura && DataPresente()">
            <template v-for="(option, index) in Operatori" :key="index">
              <div
                v-if="TestCheckedOperatore(settori, option.Id)"
                class="bg-green-500 w-full border-1 p-1"
              >
                {{ option.Nome }}
              </div>
            </template>
          </div>
          <label v-for="(option, index) in Operatori" :key="index" v-else>
            <span class="grid grid-cols-[10px_1fr] gap-2 items-center bg-yellow-200 p-1">
              <input
                type="checkbox"
                :value="option.Nome"
                :checked="TestCheckedOperatore(settori, option.Id)"
                @click="Add(settori, option.Id, ($event.target as HTMLInputElement).checked)"
              />
              <span>{{ option.Nome }}</span>
            </span>
          </label>
        </td>
      </template>
      <td class="flex flex-col gap-2">
        <span v-if="DataPresente() && Lettura">
          <button class="bg-green-400 text-white px-2 py-1 rounded w-full" @click="Lettura = false">
            Abilita Modifica
          </button></span
        >
        <span v-else class="flex flex-col gap-2">
          <button
            class="px-2 py-1 bg-blue-500 text-white rounded"
            :class="
              TestDati
                ? 'bg-green-500 cursor-pointer hover:bg-green-600'
                : 'bg-red-400 cursor-not-allowed'
            "
            :disabled="!TestDati"
            @click="Aggiungi()"
          >
            <span v-if="!DataPresente()"> Aggiungo </span>
            <span v-else> Salva </span>
          </button>
          <button
            class="px-2 py-1 bg-blue-500 text-white rounded"
            :class="
              TestDati
                ? 'bg-green-500 cursor-pointer hover:bg-green-600'
                : 'bg-red-400 cursor-not-allowed'
            "
            :disabled="!TestDati"
            @click="Elimina()"
          >
            Elimina
          </button>
          <button class="px-2 py-1 bg-green-400 text-black rounded w-full" @click="Lettura = true">
            Annulla Modifica
          </button>
        </span>
      </td>
    </tr>
  </table>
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
          <!-- PRIMA RIGA -->
          <tr
            :class="
              DataPresente(
                String(settimana[0]).padStart(2, '0') +
                  '/' +
                  String(Mese + 1).padStart(2, '0') +
                  '/' +
                  Anno,
              )
                ? 'bg-green-100'
                : ''
            "
          >
            <!-- Pulsante Zoom -->
            <td class="align-middle text-center">
              <button

                class="px-2 py-1 text-white rounded hover:bg-red-600"
                @click="Zoom(settimana)"
                :class="CheckData(settimana[0])
                    ? 'bg-green-700'
                    : 'bg-blue-500'
                "
              >
                Zoom
              </button>
            </td>

            <!-- Giorni prima riga -->
            <td v-for="(giorno, i) in settimana.slice(0, 5)" :key="i"
              colspan="1"
              class="w-full align-top p-2 text-right"
              :class="!giorno ? '!bg-gray-100' : ''"
            >
            <div class="w-full grid grid-cols-5">
            <div  style="border-right: 0px solid #000; padding: 0; margin: 0">
            <span class="font-bold rounded-full text-xl" v-if="giorno">{{ giorno }}</span>
            </div>
            </div>
            </td>
          </tr>

        </template>
      </tbody>
    </table>

    <div class="flex justify-center mt-4 hidden">
      <button @click="VaiOggi" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
        Oggi
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ref, computed, watch } from 'vue'
import TurniGiornataDellaSetttimana from '@/components/TurniGiornataDellaSetttimana.vue'
import { storeToRefs } from 'pinia'
import { DbBottega } from '@/stores/TabellaStore'
import { useTable } from '@/composable/useTable'
const route = useRoute()
const ParamId = computed(() => route.params.id)
const useStore = DbBottega.TabelleBottega('iniziative')

const store = useStore()
const { getElenco: Dati } = storeToRefs(store)

const { elenco, filtro, ordina } = useTable(Dati)
const GiorniZoom = ref<string[]>([])

const useStoreOperatori = DbBottega.TabelleBottega('operatori')
const storeOperatori = useStoreOperatori()
const { getElenco: DatiOperatori } = storeToRefs(storeOperatori)

const Operatori = computed(() => {
  //console.log('ParamId:', ParamId)
  return DatiOperatori.value.filter((operatore) => {
    const Iniziative = operatore.Iniziative?.split(',') ?? []
    return Iniziative.includes(String(ParamId.value))
  })
})

const useStoreCalendario = DbBottega.TabelleBottega('calendario')
const storeCalendario = useStoreCalendario()
const { getElenco: DatiCalendario } = storeToRefs(storeCalendario)

const Lettura = ref(true)

const Colori = {
  Giro1: 'bg-yellow-600',
  Giro2: 'bg-yellow-300',
  Accoglienza: 'bg-yellow-400',
  Mattina: 'bg-yellow-500',
  Pomeriggio: 'bg-yellow-600',
  Attesa: 'bg-yellow-400',
}

const SettoriGiorno = ref<(keyof typeof Colori)[]>([
  'Giro1',
  'Giro2',
  'Accoglienza',
  'Mattina',
  'Pomeriggio',
  'Attesa',
  'Giro2',
  'Giro1',
])

const Obj = ref<Record<string, string | Record<string, boolean>>>({})
const Giorni = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica']

const DataOggi = new Date()

const Mese = ref(DataOggi.getMonth())
const Anno = ref(DataOggi.getFullYear())

const Oggi = DataOggi.getDate()
const MeseOggi = DataOggi.getMonth()
const AnnoOggi = DataOggi.getFullYear()

const Attività = ref(elenco.value.find((item) => item.Id === ParamId.value) ?? '')
watch(ParamId, (newParamId) => {
  Attività.value = elenco.value.find((item) => item.Id === newParamId) ?? ''
})
const TestTrasporto = computed(() => {
  if (typeof Attività.value === 'string' || !Attività.value.Trasporto) return false
  return true
})
const NomeMese = computed(() =>
  new Date(Anno.value, Mese.value, 1).toLocaleDateString('it-IT', { month: 'long' }),
)

const CheckData = computed(() => {
  return (settimana: number | null | undefined) => (
    Obj.value.Data ===
    String(settimana).padStart(2, '0') + '/' + String(Mese.value + 1).padStart(2, '0') + '/' + Anno.value
  )
})

const Settimane = computed(() => {
  const PrimoGiorno = new Date(Anno.value, Mese.value, 1).getDay()

  // Lunedì = 0, Domenica = 6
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

  for (let i = 0; i < Celle.length; i += 5) {
    settimane.push(Celle.slice(i, i + 5))
  }

  return settimane
})

const CambiaMese = (incremento: number) => {
  const Data = new Date(Anno.value, Mese.value + incremento, 1)

  Mese.value = Data.getMonth()
  Anno.value = Data.getFullYear()
}

const VaiOggi = () => {
  Mese.value = MeseOggi
  Anno.value = AnnoOggi
}
const Zoom = (settimana: (number | null)[]) => {
  //console.log('Zooming settimana:', settimana)
  const ArrayGiorni: string[] = []
  settimana.forEach((giorno, index) => {
    if (!(giorno === null) && index < 5) {
      const giornoFormattato = giorno < 10 ? `0${giorno}` : `${giorno}`
      const Data = `${giornoFormattato}/${Mese.value + 1}/${Anno.value}`
      if (index === 0) {
        Obj.value = { Data }
        const DataArchiviata = DatiCalendario.value.find((item: any) => {
          //console.log(item, `${giornoFormattato}/${Mese.value + 1}/${Anno.value}`)
          return item.Data === `${giornoFormattato}/${Mese.value + 1}/${Anno.value}`
        })
        //console.log('Data archiviata:', DataArchiviata)
        if (DataArchiviata) {
          Obj.value['Id'] = String(DataArchiviata['Id'])
          Object.entries(DataArchiviata).forEach(([key, value]) => {
            //console.log(key, value, value.length)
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
}
const Aggiungi = () => {
  Object.keys(Obj.value).forEach((key) => {
    if (key !== 'Data' && key !== 'Id') {
      const valore = Obj.value[key]
      const onlyTrue = Object.entries(typeof valore === 'object' && valore ? valore : {})
        .filter(([, v]) => v === true)
        .map(([k]) => k)
        .join(', ')

      Obj.value[key] = onlyTrue
    }
  })
  //console.log(Obj.value)
  if (Obj.value.Id) {
    //console.log('Aggiornando dati:')
    storeCalendario.Aggiorna(Obj.value)
  } else {
    //console.log('Aggiungendo dati:')
    storeCalendario.Aggiungi(Obj.value)
  }
  /*
    const ParteGiorno = typeof Obj.value.Data === 'string' ? Number(Obj.value.Data.substring(0, 2)) : null
    //console.log(Settimane.value, ParteGiorno)
    Settimane.value.map((settimana) => {
      if (settimana[0] === Number(ParteGiorno)) {
        //console.log('Settimana trovata:', settimana)
        Zoom(settimana)
      }
    })*/
  Lettura.value = true
  Obj.value = {}
}

const Add = (tipo: string, id: string | unknown, checked: boolean | undefined) => {
  if (!Obj.value[tipo] || typeof Obj.value[tipo] === 'string') {
    Obj.value[tipo] = {}
  }
  if (typeof id === 'string' && id) {
    const operatori = Obj.value[tipo]
    if (typeof operatori !== 'string') {
      operatori[id] = checked ?? false
    }
  }
}
const Elimina = () => {
  const id = Obj.value.Id
  console.log('Eliminando dati:', id)
  if (typeof id === 'string') {
    storeCalendario.Elimina(id)
  }
}

const TestDati = computed(() => {
  return Object.keys(Obj.value).length > 1
})
const TestCheckedOperatore = (settori: keyof typeof Colori, id: unknown) => {
  const operatori = Obj.value[settori]
  return operatori && typeof operatori === 'object' ? !!operatori[String(id)] : false
}
const DataPresente = (data: string = String(Obj.value.Data ?? '')) => {
  //console.log('Controllando se la data è presente:', data)
  return DatiCalendario.value.some((item: any) => {
    //console.log('Controllando item:', item.Data, 'con data:', data)
    return item.Data === data
  })
}
</script>
<style lang="css" scoped>
@import 'tailwindcss';

table {
  border-collapse: collapse;
}

th, td {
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
