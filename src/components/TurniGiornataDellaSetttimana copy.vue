<template>
  <div class="py-2 bg-white m-0">
    <div id="Debug" class="hidden">
      {{ Obj }}<br />
      {{ elencoOperatori }}<br />
      {{ Data }}<br />
      {{ elencoCalendario }}<br />
      {{ elencoSettoriGiorno }}<br />
    </div>
    <div class="font-bold mb-4 hidden">{{ Data.Giorno }} - {{ Data.NomeGiorno }}</div>
    <div class="hidde">{{ Obj }}<br />{{ elencoCalendario }}</div>
    <table class="w-full table-fixed border-collapse">
      <thead>
        <tr>
          <th
            class="border p-2 text-center"
            v-for="(settore, key) in elencoSettoriGiorno"
            :key="key"
            :class="String(settore.Colore ?? '')"
            v-html="settore.Nome"
          />
          <th class="border p-2 bg-gray-100 text-center">Azione</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td
            class="border p-2 align-top bg-gray-100"
            v-for="keySettore in Object.keys(elencoSettoriGiorno)"
            :key="keySettore"
          >
            <div v-if="Lettura">
              <div
                v-for="(settore, indexsettore) in Object.keys(elencoSettoriGiorno)"
                :key="indexsettore"
              >
                <template v-if="settore === keySettore">
                  <div
                    v-for="(operatore, indexopertore) in OperatoriInAttivita"
                    :key="indexopertore"
                  >
                    <div v-if="TestCheckedOperatore(settore, operatore.Id)">
                      {{ operatore.Nome }}
                    </div>
                  </div>
                </template>
              </div>
            </div>
            <label v-for="(operatore, index) in OperatoriInAttivita" :key="index" v-else>
              <span class="grid grid-cols-[10px_1fr] gap-2 items-center bg-yellow-200 p-1">
                <input
                  type="checkbox"
                  :value="operatore.Nome"
                  :checked="TestCheckedOperatore(keySettore, operatore.Id)"
                  @click="
                    Add(
                      {
                        Id: String(
                          elencoSettoriGiorno[keySettore as keyof typeof elencoSettoriGiorno]?.Id ??
                            keySettore,
                        ),
                      },
                      operatore.Id,
                      ($event.target as HTMLInputElement).checked,
                    )
                  "
                />
                <span>{{ operatore.Nome }}</span>
              </span>
            </label>
          </td>
          <td class="border p-2 align-top bg-gray-100" id="Azione">
            <BTNModifica @click="Lettura = false" v-if="Lettura" />
            <BTNSalva
              @click="Aggiungi"
              v-else
              :class="
                Obj && Object.keys(Obj).length < 3
                  ? '!bg-red-300 cursor-not-allowed'
                  : '!bg-green-300 cursor-pointer'
              "
              :disabled="Obj && Object.keys(Obj).length < 3"
            />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { DbBottega } from '@/stores/TabellaStore'
import { useTable } from '@/composable/useTable'
import { BTNAggiungi, BTNModifica, BTNCestino, BTNSalva } from '@/components/BottoniTabella'

import { TurniGiornataDellaSettimanaTs } from '@/assets/config/TurniGiornataDellaSettimana'

const props = defineProps<{
  Data: {
    Giorno: string
    NomeGiorno: string
  }
  IdAttivita: string
}>()
  const { elencoOperatori,
    /*elencoCalendario, filtroCalendario, campoFiltroCalendario*/
    elencoSettoriGiorno,
    Obj, Lettura, OperatoriInAttivita, TestCheckedOperatore,
    Add
  } = TurniGiornataDellaSettimanaTs(props)

onMounted(() => {
  Obj.value['Data'] = props.Data.Giorno
  Obj.value['IdAttivita'] = props.IdAttivita
  if (CalendarioOperatori.value.length > 0) {
    Lettura.value = true
  } else {
    Lettura.value = false
  }
  filtroCalendario.value = String(props.Data.Giorno)
  campoFiltroCalendario.value = 'Data'
  console.log('filtroCalendario:', elencoCalendario.value)
})
/*
const useStoreIniziative = DbBottega.TabelleBottega('iniziative')
const storeInizitive = useStoreIniziative()
const { getElenco: DatiInizitive } = storeToRefs(storeInizitive)
const {
  elenco: elencoInizitive,
  filtro: filtroInizitive,
  ordina: ordinaInizitive,
} = useTable(DatiInizitive)
*
const useStoreOperatori = DbBottega.TabelleBottega('operatori')
const storeOperatori = useStoreOperatori()
const { getElenco: DatiOperatori } = storeToRefs(storeOperatori)
const {
  elenco: elencoOperatori,
  filtro: filtroOperatori,
  ordina: ordinaOperatori,
} = useTable(DatiOperatori)
*/
  const useStoreCalendario = DbBottega.TabelleBottega('calendario')
const storeCalendario = useStoreCalendario()
const { getElenco: DatiCalendario } = storeToRefs(storeCalendario)
const {
  elenco: elencoCalendario,
  filtro: filtroCalendario,
  campoFiltro: campoFiltroCalendario,
  ordina: ordinaCalendario,
} = useTable(DatiCalendario)
/*
const useStoreSettoriGiorno = DbBottega.TabelleBottega('settorigiorno')
const storeSettoriGiorno = useStoreSettoriGiorno()
const { getElenco: DatiSettoriGiorno } = storeToRefs(storeSettoriGiorno)
const {
  elenco: elencoSettoriGiorno,
  filtro: filtroSettoriGiorno,
  ordina: ordinaSettoriGiorno,
} = useTable(DatiSettoriGiorno)
/*
      const Settori = {
        'Giro1<br />Andata': 'bg-giro1-andata',
        'Giro2<br />Andata':'bg-giro2-andata',
        Accoglienza: 'bg-accoglienza',
        Mattina: 'bg-mattina',
        Pomeriggio: 'bg-pomeriggio',
        Attesa: 'bg-attesa',
        'Giro1<br />Ritorno': 'bg-giro1-ritorno',
        'Giro2<br />Ritorno': 'bg-giro2-ritorno',
      }

const Obj = ref<Record<string, string | string[] | Record<string, boolean>>>({})

const Lettura = ref(true)
const OperatoriInAttivita = computed(() =>
  elencoOperatori.value.filter((operatore) =>
    String(operatore.Iniziative ?? '').includes(String(props.IdAttivita)),
  ),
)
const TestCheckedOperatore = (settori: string, id: unknown) => {
  //console.log('TestCheckedOperatore:', settori, id, props.IdAttivita)
  //console.log('operatori:', OperatoriInAttivita.value)
  return false
}*

const Add = (settore: { Id: string }, id: string, checked: boolean | undefined) => {
  const IdSettore = String(settore.Id)

  if (!Obj.value.IdSettori) {
    Obj.value.IdSettori = []
  }

  const settori = Obj.value.IdSettori as unknown as Record<string, { IdOperatori: string[] }>[]

  const index = settori.findIndex((item) => Object.prototype.hasOwnProperty.call(item, IdSettore))

  if (checked) {
    if (index === -1) {
      settori.push({
        [IdSettore]: {
          IdOperatori: [id],
        },
      })
    } else {
      const operatori = settori[index]?.[IdSettore]?.IdOperatori

      if (operatori && !operatori.includes(id)) {
        operatori.push(id)
      }
    }
  } else if (index !== -1) {
    const settore = settori[index]
    const settoreData = settore?.[IdSettore]

    if (settoreData) {
      settoreData.IdOperatori = settoreData.IdOperatori.filter((item) => item !== id)

      if (settoreData.IdOperatori.length === 0) {
        settori.splice(index, 1)
      }
    }
  }

  if (settori.length === 0) {
    delete Obj.value.IdSettori
  }
}
*/
const CalendarioOperatori = computed(() =>
  elencoCalendario.value.filter((cal) =>
    String(cal.Iniziative ?? '').includes(String(props.IdAttivita)),
  ),
)

const Aggiungi = () => {
  /*Object.keys(Obj.value).forEach((key) => {
        if (key !== 'Data' && key !== 'Id' && key != 'IdAttivita') {
          const valore = Obj.value[key]
          const onlyTrue = Object.entries(typeof valore === 'object' && valore ? valore : {})
            .filter(([, v]) => v === true)
            .map(([k]) => k)
            .join(', ')

          Obj.value[key] = onlyTrue
        }
      })*/
  console.log(Obj.value)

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
        })
      Lettura.value = true
      Obj.value = {}
      */
}
</script>

<style scoped>
@import 'tailwindcss';

#Debug {
  @apply p-4 border bg-gray-100;
}

#Azione {
  button {
    @apply w-[35px] bg-yellow-500 rounded-full p-2;
  }
}
</style>
