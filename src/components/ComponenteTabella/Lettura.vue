<template>
  <div :class="VerificaPassato(item[Object.keys(item)[n]])">
    <span v-if="item[Object.keys(item)[n]].Type === 'date'">
      <span
        v-if="
          !item[Object.keys(item)[n]].Visibile || item[Object.keys(item)[n]].Visibile === 'visible'
        "
      >
        {{ ConvertiDataInglese(item[Object.keys(item)[n]].Value) }}
      </span>
    </span>
    <span v-else-if="item[Object.keys(item)[n]].Type === 'number'">
      <span v-if="item[Object.keys(item)[n]].Intero">
        {{ item[Object.keys(item)[n]].Value }}
      </span>
      <span v-else>
        {{ formatEuro(item[Object.keys(item)[n]].Value) }}
      </span>
    </span>
    <span
      v-else-if="item[Object.keys(item)[n]].Type === 'select'"
      v-html="IdComboNome(item[Object.keys(item)[n]])"
    />
    <span v-else-if="item[Object.keys(item)[n]].Type === 'boolean'">
      <label class="inline-flex items-center cursor-not-allowed">
        <input
          type="checkbox"
          :checked="item[Object.keys(item)[n]].Value"
          class="sr-only peer"
          disabled
        />
        <div
          class="relative w-11 h-6 bg-red-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-grenn-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-300"
        ></div>
      </label>
    </span>
    <span v-else-if="item[Object.keys(item)[n]].Type === 'checkbox'">
      <span>
        {{ CercaFasce(item[Object.keys(item)[n]].Value, item, n) }}
        <!--
        <span v-for="(el, index) in item[Object.keys(item)[n]].Value" :key="index">
          {{index}}
          <div v-if="index >=0">{{
            CercaFasce(item[Object.keys(item)[n]].Value, item, n)
          }}</div>
        </span>
        -->
      </span>
      <span class="hidden">
        {{ ArrayIdNomi(item[Object.keys(item)[n]]) }}
      </span>
    </span>
    <span v-else v-html="item[Object.keys(item)[n]].Value" />
  </div>
</template>
<script setup lang="ts">
//import { formatEuro } from '@/components/ComponenteTabella/helpers/M_yMixinold';
import { mymixin } from './Script'
import { computed } from 'vue'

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
const VerificaPassato = computed(() => {
  return (obj: any) => {
    const oggi = new Date()
    if (obj.ControllaDataPassata) {
      if (new Date(obj.Value).getTime() < oggi.getTime()) {
        return 'bg-green-300'
      }
    }
    return ''
  }
})

const CercaFasce = computed(() => {
  return (el: any, item, n) => {
    const stored = item[Object.keys(item)[n]].Value
    if (!item[Object.keys(item)[n]].Ordine) {
        if (
      Array.isArray(stored) &&
      stored.length > 0 &&
      stored.every(
        (item: unknown) => item !== null && typeof item === 'object' && !Array.isArray(item),
      )
    ) {
      //console.log('È un array di oggetti', stored)
    } else {
      //console.log('Non è un array di oggetti', stored)
      if (!Array.isArray(stored)) {
        const Arraystored = stored?.split(',')
        let result = ''
        Arraystored?.forEach((s: any) => {
          result += item[Object.keys(item)[n]].Array.find((a) => a.Id.trim() === s.trim())?.text + ', '
        })
        return result.replace(/(?:,\s*)+$/, '')
      } else {
        let result = ''
        stored.forEach((s: any) => {
          if (s !== null && typeof s === 'object' && !Array.isArray(s)) {
            result += JSON.stringify(s) + ', '
          } else {
            result += item[Object.keys(item)[n]].Array.find((a) => a.Id === s)?.text + ', '
          }
        })
        return result.replace(/(?:,\s*)+$/, '')
      }
        }
    } else // ordine===true
    {
      if (Array.isArray(item[Object.keys(item)[n]].Value)) {
        let result = ''
        item[Object.keys(item)[n]].Value.forEach((s: any) => {
          if (s !== null && typeof s === 'object' && !Array.isArray(s)) {
            result += item[Object.keys(item)[n]].Array.find((a) => a.Id === s?.Id)?.text + ' (' + s?.Ordine + '), '
          } else {
            result += item[Object.keys(item)[n]].Array.find((a) => a.Id === s)?.text + ', '
          }
        })
        result = result.replace(/<br\s*\/?>/gi, ' ')
        result = result.replace(/(?:,\s*)+$/, '')
        return result
      }
      }
  }
})

const { ConvertiDataInglese, IdComboNome, ArrayIdNomi, formatEuro } = mymixin(props)
</script>
