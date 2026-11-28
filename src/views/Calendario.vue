<template>
  <div id="Calendario">
    <h1 class="text-2xl font-bold mb-4 text-center">
      {{elencoIniziative.find(item => item.Id === ParamId)?.Nome ?? ''}}
    </h1>
    <div class="text-center mb-4 hidden">
      {{ Obj }}
    </div>
    <div>
      <button class="bg-yellow-500 px-2 py-1 rounded hover:bg-yellow-600 rounded-full" @click="Elimina">Elimina</button>
    </div>
    <div class="w-[1300px] p-2 m-auto"
      :class="typeof Obj.Data === 'string' && Obj.Data.length > 0 ? 'bg-green-700' : ''">
      <template v-if="Obj.Data">
        <div class="bg-green-200 p-3 flex justify-between">
          <div v-for="(giorno, index) in GiorniZoom" :key="index" class="flex items-center gap-2">
            <input type="checkbox" :checked="DateZoomDaVisualizzare.includes(giorno)" @change="
              ($event.target as HTMLInputElement).checked
                ? DateZoomDaVisualizzare.push(giorno)
                : (DateZoomDaVisualizzare = DateZoomDaVisualizzare.filter((g) => g !== giorno))
              " />
            <span>{{ giorno }}</span>
          </div>
        </div>
        <div v-for="giorno in GiorniZoom.filter((giorno) => DateZoomDaVisualizzare.includes(giorno))" :key="giorno"
          class="px-2 bg-white">
          <TurniGiornataDellaSetttimana :Data="{
            NomeGiorno: Giorni[GiorniZoom.indexOf(giorno)] ?? '',
            Giorno: giorno ?? '',
          }" :IdAttivita="Array.isArray(ParamId) ? (ParamId[0] ?? '') : ParamId"
            @aggiornaLettura="DataScrittura = $event ? giorno : null"
            :DataScrittura="DataScrittura ?? ''"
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
            <th v-for="giorno in Giorni.slice(0, 5)" :key="giorno" class="border p-2 bg-gray-100 text-center">
              {{ giorno }}
            </th>
          </tr>
        </thead>
        <tbody>
          <template v-for="(settimana, index) in Settimane" :key="index">
            <tr v-if="settimana.filter((g) => g !== null).length > 0">
              <td class="align-middle text-center">
                <button class="px-2 py-1 text-white rounded hover:bg-red-600" @click="Zoom(settimana)" :class="Obj.Data === ComponiData(settimana[0]) && Obj ? 'bg-green-700' : 'bg-blue-800'
                  ">
                  Zoom
                </button>
              </td>
              <td colspan="1" v-for="(giorno, i) in settimana.slice(0, 5)" :key="i"
                class="w-full align-top p-2 text-right" :class="!giorno ? '!bg-gray-100' : DataPresente(ComponiData(giorno)) ? 'bg-green-700' : ''
                  ">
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
  </div>
</template>

<script setup lang="ts">
  import {
     computed, onMounted, ref, watch, nextTick } from 'vue'
  import { CalendarioTs } from '@/assets/config/Calendario'
  import { useRoute } from 'vue-router'
  const route = useRoute()
  const DataScrittura = ref<string | null>(null)
  const ParamId = computed(() =>
    String(route.params.id ?? '')
  )

  const {
    TitoloCalendario,
    elencoIniziative,
    elencoCalendario,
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
    TurniGiornataDellaSetttimana,
    Elimina,
  } = CalendarioTs(String(ParamId.value))
  /*onMounted(async() => {
    //console.log('Mounted with ParamId:', ParamId.value)
    Iniziativa.value = elencoIniziative.value.find((item) => item.Id === ParamId.value) ?? ''
    //TitoloCalendario.value = elencoIniziative.value.find((item) => item.Id === ParamId.value)?.Nome ?? ''
    await nextTick()
    Iniziativa.value = elencoIniziative.value.find((item) => item.Id === ParamId.value) ?? ''
  })*/
  watch(
    [ParamId, elencoIniziative],
    ([id, iniziative]) => {
      const iniziativa = iniziative.find(item => item.Id === id)
      Obj.value = {}
      Iniziativa.value = iniziativa ?? ''
      TitoloCalendario.value = String(iniziativa?.Nome ?? '')
    },
    { immediate: true }
  )
</script>
