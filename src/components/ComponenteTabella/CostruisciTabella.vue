<template>
  <p class="w-full hidde">{{ Use().ObjStore }}<br /></p>
  <h1 class="text-center text-2xl w-full py-3">{{ IdTabella }}</h1>
  <div class="FormTabella grid" :id="IdTabella">
    <div v-if="CheckFiltro(ProssimoElemento ?? {}).length > 0"
      class="bg-gray-300 m-2 w-[fit-content] flex flex-col rounded-md p-2 text-center">
      Filtro
      <div v-for="(filtro, index) in CheckFiltro(ProssimoElemento ?? {})" :key="index"
        class="grid gap-2 grid-cols-2 m-2 m-auto p-2 rounded-md text-center">
        <span v-html="filtro.replace(/\s/g, '&nbsp;')"></span>
        <input type="text" @input="
          (event) =>
            (Filtro[index] = { Nome: filtro, Valore: (event.target as HTMLInputElement).value })
        " />
      </div>
    </div>
    <table cellspacing="0" cellpadding="0">
      <tr>
        <template v-for="(etichetta, index) in Intestazione" :key="index">
          <th v-if="index > 0">
            {{ (etichetta as { Etichetta: string }).Etichetta }}
            <Ordinamento @click="OrdinaColonna(index)"
              v-if="(etichetta as { Etichetta: string }).Etichetta !== 'Eliminazione'" />
            <BTNCestino class="BTNAzione" v-else @click="EliminaGruppo"
              :class="CheckGruppoDaEliminare ? '' : 'bg-gray-400 cursor-not-allowed'"
              :disabled="!CheckGruppoDaEliminare" />
          </th>
        </template>
        <th>Azione</th>
      </tr>
      <template v-for="(item, index) in items" :key="index">
        <tr v-if="parseInt(index) < items.length" :class="ClassRiga(item.Id.Value)">
          <!-- Escuode Id-->
          <td v-if="TestModificaElimina === 'E'">
            <input type="checkbox" v-if="!VerificaEliminazione(item[Object.keys(item)[0]!].Value)" @click="
              () =>
                ArrayIdEliminazione[parseInt(index)]
                  ? delete ArrayIdEliminazione[parseInt(index)]
                  : (ArrayIdEliminazione[parseInt(index)] = item.Id.Value)
            " :id="item.Id.Value" />
          </td>
          <TabellaForm :item="item" :Check="VerificaEsiste(item)" :n="n" :index="parseInt(index)"
            :IdAggiungiModificaElimina="IdAggiungiModificaElimina" v-for="n in Object.keys(item).length - 1" :key="n"
            :class="item[Object.keys(item)[n]!].Class" />
          <td style="width: 150px">
            <span v-if="item.Id.Value === 'soloinserimento'">
              <!-- <SoloInserimento :item="item" :index="parseInt(index)" :SelectIndex="!select[parseInt(index)]" /> -->
              <span v-if="VerificaEsiste(item) === 'BTNSalva'">
                <BTNSalva class="BTNAzione BTNSalva" :disabled="!Use().IdCategoriaNuovoMovimento"
                  @click="AggiungiRecord(item, parseInt(index))"
                  :class="!Use().IdCategoriaNuovoMovimento[index] ? 'BTNDisabilitato' : 'BTNSalva'"
                  v-if="ControllaCampoSoloInserimento(item)" />
                <BTNSalva class="BTNAzione" v-else :class="VerificaEsiste(item)"
                  @click="AggiungiRecord(item, parseInt(index))" />
              </span>
              <span v-else>Movimento esistente</span>
            </span>
            <span v-else>
              <span v-if="IdAggiungiModificaElimina === item.Id.Value" class="Centra">
                <BTNConferma class="BTNAzione BTNEliminaDefinitivamente" v-if="TestModificaElimina === 'E'"
                  @click="BTNAzione({ Tipo: 'EliminaDefinitivamente', Id: item.Id.Value })" />
                <BTNSalva class="BTNAzione" :disabled="ValidareCampi"
                  :class="ValidareCampi ? 'BTNDisabilitato' : 'BTNSalva'" v-else
                  @click="BTNAzione({ Tipo: 'Salva', Id: item.Id.Value })" />
                <BTNIndietro class="BTNAzione BTNIndietro" @click="
                  BTNAzione({
                    Tipo: 'Annulla',
                    Id: undefined,
                  })
                  " />
              </span>
              <span v-else-if="item.Id.Value != -1" class="Centra">
                <BTNModifica class="BTNAzione" @click="BTNAzione({ Tipo: 'AbilitaModifica', Id: item.Id.Value })" />
                <BTNCestino :class="VerificaEliminazione(item[Object.keys(item)[0]!].Value)
                  ? 'BTNAzione BTNDisabilitato'
                  : 'BTNAzione'
                  " @click="
                    BTNAzione({
                      Tipo: 'AbilitaElimina',
                      Id: item.Id.Value,
                    })
                    " :disabled="VerificaEliminazione(item[Object.keys(item)[0]!].Value)" />
              </span>
            </span>
          </td>
        </tr>
      </template>
      <tr :class="ClassRiga('0')">
        <template v-if="TestModificaElimina === 'I'">
          <td v-for="n in Object.keys(Use().ItemsStore[0]).length - 1" :key="n" class="px-[10px]">
          <span v-if="!Use().ObjStore['Nessuno']">
            <span v-if="
              Use().ItemsStore[0][Object.keys(Use().ItemsStore[0])[n]!].Visibile === false ||
              Use().ItemsStore[0][Object.keys(Use().ItemsStore[0])[n]!].Visibile === undefined
            ">
              <textarea v-if="Use().ItemsStore[0][Object.keys(Use().ItemsStore[0])[n]!].Type === 'textarea'"
                v-model="Use().ObjStore[Object.keys(Use().ItemsStore[0])[n]!]"
                :class="Use().ItemsStore[0][Object.keys(Use().ItemsStore[0])[n]!].Class" style="margin: 10px" />
              <select v-else-if="Use().ItemsStore[0][Object.keys(Use().ItemsStore[0])[n]!].Type === 'select'"
                v-model="Use().ObjStore[Object.keys(Use().ItemsStore[0])[n]!]"
                :class="Use().ItemsStore[0][Object.keys(Use().ItemsStore[0])[n]!].Class">
                <option v-for="(item, index) in Use().ItemsStore[0][Object.keys(Use().ItemsStore[0])[n]!]
                  .Array" :key="index" :value="item.value">
                  {{ item.text }}
                </option>
              </select>
              <div v-else-if="
                Use().ItemsStore[0][Object.keys(Use().ItemsStore[0])[n]!].Type === 'toggle'
              ">
                <label class="inline-flex items-center cursor-pointer">
                  <input type="checkbox" v-model="Use().ObjStore[Object.keys(Use().ItemsStore[0])[n]!]"
                    class="sr-only peer" />
                  <div
                    class="relative w-11 h-6 bg-red-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600">
                  </div>
                </label>
              </div>
              <div v-else-if="
                Use().ItemsStore[0][Object.keys(Use().ItemsStore[0])[n]!].Type === 'checkbox'
              " class="text-left p-3 w-[250px]">
                <div v-for="(option, index) in Use().ItemsStore[0][Object.keys(Use().ItemsStore[0])[n]!].Array"
                  :key="index" class="text-left bg-white h-7">
                  <input type="checkbox" class="mx-2" :value="option.value"
                    @click="Add(option.Id, ($event.target as HTMLInputElement).checked, Object.keys(Use().ItemsStore[0])[n]!)" />
                  <label>{{ option.text.replace(/<br\s*\/?>/gi, ' ') }}</label>
                  <input :id="'ordine'+option.Id" type="number" v-if="Use().ItemsStore[0][Object.keys(Use().ItemsStore[0])[n]!].Ordine"
                    class="w-11 h-5 px-0 border-1 m-1 float-right" :disabled="OrdineTestID(option.Id, Object.keys(Use().ItemsStore[0])[n]!)" :class="OrdineTestID(option.Id, Object.keys(Use().ItemsStore[0])[n]!) ? '!bg-red-400' : '!bg-blue-400'"
                    @change="Add(option.Id, true, Object.keys(Use().ItemsStore[0])[n]!, Number(($event.target as HTMLInputElement).value))" />
                </div>
              </div>
              <input :Type="Use().ItemsStore[0][Object.keys(Use().ItemsStore[0])[n]!].Type" v-else
                v-model="Use().ObjStore[Object.keys(Use().ItemsStore[0])[n]!]" :class="Use().ItemsStore[0][Object.keys(Use().ItemsStore[0])[n]!].Type === 'date'
                  ? 'text-center'
                  : ''
                  " />
            </span>
          </span>
          </td>
        </template>
        <td class="Centra">
          <BTNAggiungi class="BTNAzione mt-[20px]" @click="BTNAzione({ Tipo: 'AbilitaAggiungi', Id: '0' })"
            v-if="TestModificaElimina != 'I'" />
          <span v-else class="Centra">
            <BTNSalva class="BTNAzione BTNSalva mt-[20px]" @click="BTNAzione({ Tipo: 'Salva', Id: '0' })"
              :disabled="ValidareCampi" :class="ValidareCampi ? 'BTNDisabilitato' : 'BTNSalva'"
              style="margin-top: 20px" />
            <BTNIndietro class="BTNAzione BTNIndietro" @click="
              BTNAzione({
                Tipo: 'Annulla',
                Id: undefined,
              })
              " style="margin-top: 20px" />
          </span>
        </td>
      </tr>
    </table>
  </div>
</template>

<script setup lang="ts">
  import './assets/Style.scss'
  import { onBeforeMount, computed, watch } from 'vue'
  import { mymixin } from './Script'
  import BTNAggiungi from './iconesvg/Aggiungi.vue'
  import BTNModifica from './iconesvg/Modifica.vue'
  import BTNCestino from './iconesvg/Cestino.vue'
  import BTNSalva from './iconesvg/Salva.vue'
  import BTNIndietro from './iconesvg/Indietro.vue'
  import BTNConferma from './iconesvg/Conferma.vue'
  import Ordinamento from './iconesvg/Ordinamento.vue'
  import { Use } from './stores/CostruisciTabella.module.ts'
  import TabellaForm from './TabellaForm.vue'

  const Add = (text: string, value: boolean, key: string, ordine?: number) => {
    console.log('Add called with', text, value, key, ordine)
    const elenco = Use().ObjStore[key] || []
    if (props.items[0][key].Ordine) {
      // checkbox con ordine
      const IdEsistente = elenco.findIndex((el: { Id: string }) => el.Id === text)
      if (IdEsistente !== -1) {
        if (ordine !== undefined) {
          elenco[IdEsistente].Ordine = ordine
        } else {
          elenco.splice(IdEsistente, 1)
          const input = document.querySelector<HTMLInputElement>(`#ordine${text}`)
          if (input) input.value = ''
        }
      } else {
        elenco.push({ Id: text, Ordine: ordine })
      }
      Use().ObjStore[key] = elenco
    } else {
      // checkbox senza ordinw
      if (value) {
        elenco.push(text)
      } else {
        const index = elenco.findIndex((el: { text: string }) => el.text === text)
        elenco.splice(index, 1)
      }
      Use().ObjStore[key] = elenco.filter((el: { value: boolean }) => el.value !== false)
    }
  }

  const OrdineTestID = computed(() => {
    return (Id: string, key: string) => {
      const elenco = Use().ObjStore[key] || []
      return !elenco.some((el: { Id: string }) => el.Id === Id)
    }
  })
  const props = defineProps({
    items: {
      type: Object,
      required: true,
    },
    ProssimoElemento: {
      type: Object,
      required: false,
    },
    pinia: {
      type: null,
      required: true,
    },
    IdTabella: {
      type: String,
      required: true,
    },
    piniaverifica: {
      type: null,
      required: false,
    },
  })

  const {
    Intestazione,
    IdAggiungiModificaElimina,
    TestModificaElimina,
    BTNAzione,
    ClassRiga,
    ValidareCampi,
    VerificaEliminazione,
    /*AssegnaValoreCombo,
    IdComboNome,*/
    AggiungiRecord,
    VerificaEsiste,
    ControllaCampoSoloInserimento,
    CheckFiltro,
    Filtro,
    ArrayIdEliminazione,
    EliminaGruppo,
    CheckGruppoDaEliminare,
  } = mymixin(props)

  const emit = defineEmits(['ordinamento', 'filtro'])

  const OrdinaColonna = (index: number) => {
    emit('ordinamento', index)
  }

  watch(
    () => props.items,
    () => {
      if (props.items.length > 0) {
        Use().ItemsStore = props.items
      }
    },
  )
  watch(Filtro.value, () => {
    //console.log('Filtro.value', Filtro.value)
    emit('filtro', Filtro.value)
  })
  onBeforeMount(async () => {
    Use().ItemsStore = props.items
  })
</script>
