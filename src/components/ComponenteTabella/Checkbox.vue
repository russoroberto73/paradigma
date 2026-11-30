<template>
  <div class="h-[90px] text-left overflow-y-auto bg-white px-3 m-3">
    <label v-for="(option) in item[Object.keys(item)[n]!].Array" :key="option.value">
      {{ Trova(option.Id) }}
      <span class="grid grid-cols-[10px_1fr_40px] gap-2 items-center">
        <input type="checkbox" :value="option.value" :checked="Presente().includes(option.Id)"
          @click="Add(option.Id, ($event.target as HTMLInputElement).checked)" />
        <span>{{ option.text.replace(/<br\s*\/?>/gi, ' ') }}</span>
        <input type="number" :id="'ordine-' + option.Id"
          :class="!Presente().includes(option.Id) ? '!bg-red-400' : '!bg-blue-400'"
          :disabled="!Presente().includes(option.Id)" :value="TrovaIdOrdine(option.Id)"
          v-if="Use().ItemsStore[0][Object.keys(Use().ItemsStore[0])[n]!].Ordine"
          class="w-11 h-5 px-0 border-1 m-1 float-right"
          @change="Add(option.Id, Object.keys(Use().ItemsStore[0])[n]!, Number(($event.target as HTMLInputElement | null)?.value ?? 0))" />
      </span>
    </label>
  </div>
</template>
<script setup lang="ts">
  import { onMounted, computed } from 'vue'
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
    if (!Use().ObjStore[Object.keys(props.item)[props.n]!]) {
      //console.log('ObjStore does not exist for key:', Object.keys(props.item)[props.n])
      //console.log('Initializing ObjStore for key:', Object.keys(props.item)[props.n])
      Use().ObjStore[Object.keys(props.item)[props.n]!] = []
    }
  })
  const Add = (IdText: string, valore: string | boolean, ordine?: number) => {
    //console.log('Add called with:', IdText, valore, ordine, props.item[Object.keys(props.item)[props.n]].Ordine)
    const ArrayCampo = Use().ObjStore[Object.keys(props.item)[props.n]!] || []
    const indexIdTest = ArrayCampo.findIndex((el: unknown) => el === IdText)
    if (valore) {
      //console.log('aggiungi', ordine)
      if (props.item[Object.keys(props.item)[props.n]!].Ordine) {
        const elenco = Use().ObjStore[Object.keys(props.item)[props.n]!]
        //console.log('elenco:', elenco)
        const idTrovato = elenco.findIndex((el: { Id: string }) => el.Id === IdText)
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
  /*
  const a = computed(() => {
    return (id: string) => {

    }
  })*/
  const Presente = computed(() => {
    return (id?: string): string[] => {
      console.log('Presente called with id:', id)
      const key = Object.keys(Use().ItemsStore[0] ?? {})[props.n]
      let Ritorno: string[] = []

      if (key === undefined) return []

      if (props.item[Object.keys(props.item)[props.n]!].Ordine) {
        const stored: unknown = Use().ObjStore[key]

        if (!Array.isArray(stored)) return []

        return stored.map((el: unknown) => {
          if (typeof el === 'string') return el
          if (typeof el !== 'object' || el === null || !('Id' in el) || typeof el.Id !== 'string') return ''

          const input = document.getElementById(`ordine-${el.Id}`) as HTMLInputElement | null
          if (input) {
            input.value = String(('Ordine' in el ? el.Ordine : undefined) ?? '0')
          }

          return el.Id
        }).filter(Boolean)
      } else {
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
    const array = props.item[Object.keys(props.item)[props.n]!].Array.find((el: { text: string }) => el.text === Id) || []
    const trovato = array.map((el: { Id: string }) => { if (el.Id === Id) return { ...el, ordine: 0 } })
    return trovato.length > 0 ? trovato[0] : ''
  }

  const TrovaIdOrdine = (Id: string) => {
    const elenco = Use().ObjStore[Object.keys(props.item)[props.n]!]
    //console.log('elenco:', elenco)
    if (elenco) {
      const idTrovato = elenco.findIndex((el: { Id: string }) => el.Id === Id)
      if (idTrovato !== -1) {
        //console.log('idTrovato:', idTrovato)
        return elenco[idTrovato].Ordine
      }
    }
    return 0
  }
</script>
