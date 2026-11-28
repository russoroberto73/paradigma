<template>
  <div class="py-2 bg-white m-0">
    <div id="Debug" class="hidden">
      {{ Obj }}<br />
      {{ Data }}<br /><br />
      {{ elencoCalendario }}<br />
    </div>
    <div class="font-bold mb-4 hidden">{{ Data.Giorno }} - {{ Data.NomeGiorno }}</div>
    <div class="hidden">{{ Obj }}</div>
    <table class="w-full table-fixed border-collapse">
      <thead>
        <tr>
          <th class="border p-2 text-center" v-for="(fascia, key) in ArrayFasce" :key="key"
            :class="String(fascia.Colore ?? '')" v-html="fascia.Nome" />
          <th class="border p-2 bg-gray-100 text-center">Azione</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="border p-2 align-top bg-gray-100" v-for="(keyFasce, indexFascia) in Object.keys(ArrayFasce)"
            :key="indexFascia">
            <TurniLettura :IdFasciaOraria="String(ArrayFasce[indexFascia]?.Id ?? '')" :Data="props.Data.Giorno" />
          </td>
          <td class="border p-2 align-top bg-gray-100" id="Azione">
            <BTNLucchettoChiuso @click="Lettura = false; emit('aggiornaLettura',true)" v-if="!(DataScrittura===props.Data.Giorno && !Lettura)" />
            <BTNLucchettoAperto @click="Lettura = true; emit('aggiornaLettura', false)" class="!bg-green-500" v-if="(DataScrittura===props.Data.Giorno && !Lettura)" />
            <BTNCestino @click="Elimina" class="hidden" />
          </td>
        </tr>
        <tr v-if="DataScrittura===props.Data.Giorno">
          <td class="border p-2 align-top bg-gray-100" v-for="(keyFasce, indexFascia) in Object.keys(ArrayFasce)"
            :key="indexFascia">
            <TurniScrittura :Data="props.Data.Giorno" :IdFasciaOraria="ArrayFasce[indexFascia]?.Id"
               />
          </td>
        </tr>
      </tbody>
    </table>

  </div>
</template>

<script setup lang="ts">
  import { onMounted, watch, ref } from 'vue'
  import { BTNCestino, BTNLucchettoAperto, BTNLucchettoChiuso } from '@/components/BottoniTabella'

  import { TurniGiornataDellaSettimanaTs } from '@/assets/config/TurniGiornataDellaSettimana'

const emit = defineEmits<{
  aggiornaLettura: [valore: boolean]
}>()
  const Lettura = ref(true)
  //const DataScrittura = ref('')

  const ArrayFasce = ref<any[]>([])

  const props = defineProps<{
    Data: {
      Giorno: string
      NomeGiorno: string
    }
    IdAttivita: string,
    DataScrittura: string
  }>()


  const {
    elencoCalendario,
    filtroCalendario,
    campoFiltroCalendario,
    elencoIniziative,
    filtroIniziative,
    campoFiltroIniziative,
    elencoFasceOrarie,
    Obj,
    //Lettura,
    /*OperatoriInAttivita,
    CalendarioOperatori,
    TestCheckedOperatore,
    Add,*/
    Aggiungi,
    Elimina,
    IdSettori,
    TurniLettura,
    TurniScrittura,
  } = TurniGiornataDellaSettimanaTs(props)

  onMounted(() => {
    Obj.value['Data'] = props.Data.Giorno
    Obj.value['IdAttivita'] = props.IdAttivita
    filtroCalendario.value = String(props.Data.Giorno)
    campoFiltroCalendario.value = 'Data'
//DataScrittura.value = props.Data.Giorno
    filtroIniziative.value = props.IdAttivita
    campoFiltroIniziative.value = 'Id'
    const fasceOrarie = elencoIniziative.value[0]?.IdFasceOrarie
    if (Array.isArray(fasceOrarie)) {
      ArrayFasce.value = fasceOrarie.map((fascia: any) => {
        const foundFascia = elencoFasceOrarie.value.find((f: any) => f.Id === fascia.Id)
        if (foundFascia) {
          return { ...fascia, Nome: foundFascia.Nome, Colore: foundFascia.Colore }
        }
        return null
      })
      //console.log('ArrayFasce', ArrayFasce.value)
    }
  })
  watch(() => props.IdAttivita, (newVal) => {
    //console.log(newVal)
    Obj.value['IdAttivita'] = newVal

    filtroIniziative.value = props.IdAttivita
    campoFiltroIniziative.value = 'Id'
    const fasceOrarie = elencoIniziative.value[0]?.IdFasceOrarie
    //console.log('FasceOrarie', fasceOrarie, 'elencoFasceOrarie.value', elencoFasceOrarie.value, 'elencoSettoriGiorno.value', elencoSettoriGiorno.value)
    if (Array.isArray(fasceOrarie)) {
      ArrayFasce.value = fasceOrarie.map((fascia: any) => {
        const foundFascia = elencoFasceOrarie.value.find((f: any) => f.Id === fascia.Id)
        if (foundFascia) {
          return { ...fascia, Nome: foundFascia.Nome, Colore: foundFascia.Colore }
        }
        return null
      })
      //console.log('ArrayFasce', ArrayFasce.value)
    }
  })
</script>
