<template>
  <h1 class="text-2xl font-bold mb-4 text-center">
    {{ elenco.find((item) => item.Id === useRoute().params.id)?.Nome ?? '' }}
  </h1>

  <div class="w-[1900px] mx-auto bg-white rounded-xl shadow p-4">
    <!-- Intestazione -->
    <div class="flex justify-between items-center mb-5">
      <button @click="CambiaMese(-1)" class="px-3 py-2 rounded hover:bg-gray-100">&lt;</button>

      <h2 class="text-xl font-bold capitalize">{{ NomeMese }} {{ Anno }}</h2>

      <button @click="CambiaMese(1)" class="px-3 py-2 rounded hover:bg-gray-100">&gt;</button>
    </div>
    <div>
      <button
        @click="Modalita = 0"
        class="px-3 py-2 rounded hover:bg-gray-100"
        :class="{ 'bg-green-200': Modalita === 0 }"
      >
        Modalità 0
      </button>
      <button
        @click="Modalita = 1"
        class="px-3 py-2 rounded hover:bg-gray-100"
        :class="{ 'bg-green-200': Modalita === 1 }"
      >
        Modalità 1
      </button>
    </div>
    <!-- Calendario -->
    <table class="w-full table-fixed border-collapse">
      <thead>
        <tr>
          <th
            v-for="giorno in Giorni"
            :key="giorno"
            class="border p-2 bg-gray-100 text-center w-20"
            :class="
              Giorni.indexOf(giorno) > 4 ? '!w-[1px] !border-0 bg-white text-transparent' : ''
            "
          >
            {{ giorno }}
          </th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(settimana, index) in Settimane" :key="index">
          <td
            v-for="(giorno, i) in settimana"
            :key="i"
            class="border h-20 align-top p-2 text-right"
            :class="i > 4 ? '!border-0 text-transparent' : ''"
          >
            <span v-if="giorno">
              <div class="font-bold bg-blue-200 w-4 rounded-full text-center p-1 w-6 mb-1">{{ giorno }}</div>
              <span v-if="i < 5">
                <div v-if="Modalita === 0" :class="Colori.Giro1">Giro 1</div>
                <div :class="Modalita === 1 ? 'bg-yellow-300' : ''" class="Cella">
                  <select>
                    <option>Operatore 1</option>
                  </select>
                  <select>
                    <option>Operatore 2</option>
                  </select>
                </div>
                <div v-if="Modalita === 0" :class="Colori.Giro2">Giro 2</div>
                <div :class="Modalita === 1 ? 'bg-red-200' : ''" class="Cella">
                  <select>
                    <option>Operatore 1</option>
                  </select>
                  <select>
                    <option>Operatore 2</option>
                  </select>
                </div>
                <div v-if="Modalita === 0" :class="Colori.Accoglienza">Accoglienza</div>
                <div :class="Modalita === 1 ? 'bg-red-300' : ''" class="Cella">
                  <select>
                    <option>Operatore 1</option>
                  </select>
                </div>
                <div v-if="Modalita === 0" :class="Colori.Mattina">Mattina</div>
                <div :class="Modalita === 1 ? 'bg-yellow-600' : ''" class="Cella">
                  <select>
                    <option>Operatore 1</option>
                  </select>
                  <select>
                    <option>Operatore 2</option>
                  </select>
                  <select>
                    <option>Operatore 3</option>
                  </select>
                  <select>
                    <option>Operatore 4</option>
                  </select>
                </div>
                <div v-if="Modalita === 0" :class="Colori.Pomeriggio">Pomeriggio</div>
                <div :class="Modalita === 1 ? 'bg-yellow-600' : ''" class="Cella">
                  <select>
                    <option>Operatore 1</option>
                  </select>
                  <select>
                    <option>Operatore 2</option>
                  </select>
                  <select>
                    <option>Operatore 3</option>
                  </select>
                  <select>
                    <option>Operatore 4</option>
                  </select>
                </div>
                <div v-if="Modalita === 0" :class="Colori.Attesa">Attesa</div>
                <div :class="Modalita === 1 ? 'bg-yellow-400' : ''" class="Cella">
                  <select>
                    <option>Operatore 1</option>
                  </select>
                </div>
                <div v-if="Modalita === 0" :class="Colori.Giro1">Giro 1</div>
                <div :class="Modalita === 1 ? 'bg-red-200' : ''" class="Cella">
                  <select>
                    <option>Operatore 1</option>
                  </select>
                  <select>
                    <option>Operatore 2</option>
                  </select>
                </div>
                <div v-if="Modalita === 0" :class="Colori.Giro2">Giro 2</div>
                <div :class="Modalita === 1 ? 'bg-yellow-300' : ''" class="Cella">
                  <select>
                    <option>Operatore 1</option>
                  </select>
                  <select>
                    <option>Operatore 2</option>
                  </select>
                </div>
              </span>
            </span>
          </td>
        </tr>
      </tbody>
    </table>

    <div class="flex justify-center mt-4">
      <button @click="VaiOggi" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
        Oggi
      </button>
    </div>
  </div>


</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ref, computed } from 'vue'

import { storeToRefs } from 'pinia'
import { DbBottega } from '@/stores/TabellaStore'
import { useTable } from '@/composable/useTable'
const useStore = DbBottega.TabelleBottega('iniziative')

const store = useStore()
const { getElenco: Dati } = storeToRefs(store)

const { elenco, filtro, ordina } = useTable(Dati)

const Modalita = ref(0)

const Colori = {
  Giro1: 'bg-yellow-600',
  Giro2: 'bg-yellow-300',
  Accoglienza: 'bg-yellow-400',
  Mattina: 'bg-yellow-500',
  Pomeriggio: 'bg-yellow-600',
  Attesa: 'bg-yellow-400',
}

const Giorni = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom']

const DataOggi = new Date()

const Mese = ref(DataOggi.getMonth())
const Anno = ref(DataOggi.getFullYear())

const Oggi = DataOggi.getDate()
const MeseOggi = DataOggi.getMonth()
const AnnoOggi = DataOggi.getFullYear()

const NomeMese = computed(() =>
  new Date(Anno.value, Mese.value, 1).toLocaleDateString('it-IT', { month: 'long' }),
)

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

  for (let i = 0; i < Celle.length; i += 7) {
    settimane.push(Celle.slice(i, i + 7))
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
</style>
