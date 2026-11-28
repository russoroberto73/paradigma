<template>
  <div class="h-[90px] text-left overflow-y-auto bg-white px-3 m-3">
    <label v-for="(option, index) in item[Object.keys(item)[n]].Array" :key="option.value">
      {{ Trova(option.Id) }}
      <span class="grid grid-cols-[10px_1fr_40px] gap-2 items-center">
        <input type="checkbox" :value="option.value" :checked="Presente().includes(option.Id)"
          @click="Add(option.Id, $event.target.checked)" />
        <span>{{ option.text.replace(/<br\s*\/?>/gi, ' ') }}</span>
        <input type="number" :id="'ordine-' + option.Id"
          :class="!Presente().includes(option.Id) ? '!bg-red-400' : '!bg-blue-400'"
          :disabled="!Presente().includes(option.Id)" :value="TrovaIdOrdine(option.Id)"
          v-if="Use().ItemsStore[0][Object.keys(Use().ItemsStore[0])[n]].Ordine"
          class="w-11 h-5 px-0 border-1 m-1 float-right"
          @change="Add(option.Id, Object.keys(Use().ItemsStore[0])[n], Number($event.target.value))" />
      </span>
    </label>
  </div>
</template>
<script setup lang="ts">
  import { onMounted,computed } from 'vue'
  import { Use } from './stores/CostruisciTabella.module'

  const props = defineProps({
    item: {
      type: Object,
      required: true,
    },
    n: {
      type: Number,
      required: true,
    },
  })
  onMounted(() => {
    //console.log('Component mounted')
    if (!Use().ObjStore[Object.keys(props.item)[props.n]]) {
      //console.log('ObjStore does not exist for key:', Object.keys(props.item)[props.n])
      //console.log('Initializing ObjStore for key:', Object.keys(props.item)[props.n])
      Use().ObjStore[Object.keys(props.item)[props.n]] = []
    }
  })
  const Add = (IdText: string, valore: string, ordine?: number) => {
    //console.log('Add called with:', IdText, valore, ordine, props.item[Object.keys(props.item)[props.n]].Ordine)
    const ArrayCampo = Use().ObjStore[Object.keys(props.item)[props.n]] || []
    const indexIdTest = ArrayCampo.findIndex((el) => el === IdText)
    if (valore) {
      //console.log('aggiungi', ordine)
      if (props.item[Object.keys(props.item)[props.n]].Ordine) {
        const elenco = Use().ObjStore[Object.keys(props.item)[props.n]]
        //console.log('elenco:', elenco)
        const idTrovato = elenco.findIndex((el) => el.Id === IdText)
        if (idTrovato !== -1) {
          //console.log('idTrovato:', idTrovato)
          elenco[idTrovato].Ordine = ordine
        } else {
          elenco.push({ Id: IdText, Ordine: ordine })
        }
      } else {
        ArrayCampo.push(IdText)
      }
    } else {
      ArrayCampo.splice(indexIdTest, 1)
    }
  }
  const a = computed(() => {
    return (id: string) => {

    }
  })
  const Presente = computed(() => {
    return (id?: string): string[] => {
      const key = Object.keys(Use().ItemsStore[0] ?? {})[props.n]
      let Ritorno: string[] = []

      if (props.item[Object.keys(props.item)[props.n]].Ordine) {
        const stored: unknown = Use().ObjStore[key]

        if (Array.isArray(stored)) {
          Ritorno = stored
        }

        Ritorno = Ritorno.map(el => {
          //console.log('#ordine'+el.Id)
          const input = document.querySelector<HTMLInputElement>(`#ordine${el.Id}`)
          //console.log('Input element:', input)
          if (input) {
            //console.log('Setting input value for', el.Id)
            input.value = el.Ordine ?? '0'
          }

          return typeof el === 'object' && el !== null ? el.Id : el
        })

        return Ritorno
      } else {
        if (key === undefined) return []

        const stored: unknown = Use().ObjStore[key]

        if (Array.isArray(stored)) {
          if (
            stored.length > 0 &&
            stored.every((item: unknown) =>
              item !== null && typeof item === 'object' && !Array.isArray(item)
            )
          ) {
            // Array di oggetti
          } else {
            Ritorno = stored
          }
        }

        if (typeof stored === 'string') {
          Ritorno = stored.split(',').map(el => el.trim()).filter(Boolean)
        }

        return Ritorno
      }
    }
  })
  const Trova = (Id: string) => {
    //console.log(Use().ObjStore[Object.keys(props.item)[props.n]].find((el) => el.text === Id));
    const array = props.item[Object.keys(props.item)[props.n]].Array.find((el) => el.text === Id) || []
    const trovato = array.map((el) => { if (el.Id === Id) return { ...el, ordine: 0 } })
    return trovato.length > 0 ? trovato[0] : ''
  }

  const TrovaIdOrdine = (Id: string) => {
    const elenco = Use().ObjStore[Object.keys(props.item)[props.n]]
    //console.log('elenco:', elenco)
    if (elenco) {
      const idTrovato = elenco.findIndex((el) => el.Id === Id)
      if (idTrovato !== -1) {
        //console.log('idTrovato:', idTrovato)
        return elenco[idTrovato].Ordine
      }
    }
    return 0
  }
</script>
