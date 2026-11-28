import { ref, computed, type Ref } from 'vue'

type Elemento = {
  [key: string]: unknown
}

type TipoFiltro =
  | 'includes'
  | 'equals'
  | 'startsWith'
  | 'endsWith'
  | 'notEquals'
  | 'isTrue'
  | 'isFalse'

type ModalitaFiltro = 'filtroSingolo' | 'filtroAnd' | 'filtroOr'

type Filtro = {
  campo: string
  valore: string
  tipo: TipoFiltro
}

function corrisponde(elemento: Elemento, filtro: Filtro): boolean {
  const valore = elemento[filtro.campo]
  const testo = filtro.valore.toLowerCase()
  const valoreTesto = String(valore ?? '').toLowerCase()
//console.log('Valore testo:', valoreTesto, filtro.tipo, testo)
  switch (filtro.tipo) {
    case 'includes':
      return valoreTesto.includes(testo)
    case 'equals':
      return valoreTesto === testo
    case 'startsWith':
      return valoreTesto.startsWith(testo)
    case 'endsWith':
      return valoreTesto.endsWith(testo)
    case 'notEquals':
      return valoreTesto !== testo
    case 'isTrue':
      return valore === true
    case 'isFalse':
      return valore === false
  }
}

export function useTable(collezione: Ref<Elemento[]>) {
  const modalitaFiltro = ref<ModalitaFiltro>('filtroSingolo')

  // Usati nella modalità filtroSingolo
  const filtro = ref('')
  const campoFiltro = ref('')
  const tipoFiltro = ref<TipoFiltro>('equals')

  // Usati nelle modalità filtroAnd e filtroOr
  const filtri = ref<Filtro[]>([])

  const campoOrdinamento = ref('')
  const ordine = ref<'asc' | 'desc'>('asc')

  const elenco = computed(() => {
    let risultato = [...collezione.value]

    if (modalitaFiltro.value === 'filtroSingolo') {
      if (campoFiltro.value) {
        const criterio: Filtro = {
          campo: campoFiltro.value,
          valore: filtro.value,
          tipo: tipoFiltro.value,
        }
        //console.log('Criterio filtro singolo:', criterio)
        risultato = risultato.filter((elemento) =>
          corrisponde(elemento, criterio),
        )
      } else if (filtro.value) {
        const testo = filtro.value.toLowerCase()

        risultato = risultato.filter((elemento) =>
          Object.values(elemento).some((valore) =>
            String(valore).toLowerCase().includes(testo),
          ),
        )
      }
    } else {
      const filtriAttivi = filtri.value.filter((criterio) => criterio.campo)

      if (filtriAttivi.length > 0) {
        risultato = risultato.filter((elemento) =>
          modalitaFiltro.value === 'filtroAnd'
            ? filtriAttivi.every((criterio) => corrisponde(elemento, criterio))
            : filtriAttivi.some((criterio) => corrisponde(elemento, criterio)),
        )
      }
    }

    if (campoOrdinamento.value) {
      risultato.sort((a, b) => {
        const valoreA = a[campoOrdinamento.value] as string | number
        const valoreB = b[campoOrdinamento.value] as string | number

        if (valoreA === valoreB) return 0

        const confronto = valoreA > valoreB ? 1 : -1
        return ordine.value === 'asc' ? confronto : -confronto
      })
    }

    return risultato
  })

  function ordina(campo: string) {
    if (campoOrdinamento.value === campo) {
      ordine.value = ordine.value === 'asc' ? 'desc' : 'asc'
    } else {
      campoOrdinamento.value = campo
      ordine.value = 'asc'
    }
  }

  return {
    modalitaFiltro,
    filtro,
    campoFiltro,
    tipoFiltro,
    filtri,
    campoOrdinamento,
    ordine,
    elenco,
    ordina,
  }
}
