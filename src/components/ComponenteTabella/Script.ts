import { Use } from './stores/CostruisciTabella.module'
import { ref, computed } from 'vue'
const TestModificaElimina = ref('')
const ArrayIdEliminazione = ref<string[]>([])
export function mymixin(props: any) {
  const IdAggiungiModificaElimina = ref('')
  const Obj = ref()
  const ConvertiDataInglese = (Data: string) => {
    let tmp = ''
    if (Data) {
      const gg = Data.substring(8, 10)
      const mm = Data.substring(5, 7)
      const aaaa = Data.substring(0, 4)
      tmp = gg + '-' + mm + '-' + aaaa
    }
    return tmp
  }
  const Intestazione = computed(() => {
    const tmp: object[] = []
    Object.keys(props.items).forEach((item) => {
      if (parseInt(item) === 0) {
        Object.keys(props.items[item]).forEach((iteminterno, index) => {
          if (TestModificaElimina.value === 'E' && index === 1) {
            tmp.push({ Campo: 'Eliminazione', Etichetta: 'Eliminazione' })
          }
          const Etichetta = props.items[item][iteminterno].Etichetta
          tmp.push({ Campo: iteminterno, Etichetta: Etichetta ? Etichetta : iteminterno })
        })
      }
    })
    return tmp
  })

  const CheckGruppoDaEliminare = computed(() => {
    let tmp = false
    ArrayIdEliminazione.value.forEach((item) => {
      if (item) {
        tmp = true
      }
    })
    return tmp
  })

  const EliminaGruppo = () => {
    //console.log('eliminagruppo', ArrayIdEliminazione.value)
    TestModificaElimina.value = 'M'
    IdAggiungiModificaElimina.value = ''
    ArrayIdEliminazione.value.forEach((item) => {
      if (item) {
        //console.log('eliminagruppo', item)
        props.pinia.Elimina(item)
      }
    })
    ArrayIdEliminazione.value = []
  }

  const BTNAzione = (param: { Tipo: string; Id: string | undefined }) => {
    let ObjTrovato: any
    const NuovoObj: { [key: string]: any } = {}
    if (param.Id && param.Id.length > 1) {
      ObjTrovato = props.items.find((item: { Id: { Value: string } }) => item.Id.Value === param.Id)
      //console.log('objtrovato', ObjTrovato)
      Object.keys(ObjTrovato).forEach((item) => {
        if (ObjTrovato[item].Visibile === 'hidden' && ObjTrovato[item].Value === '') {
          NuovoObj[item] = '#'
        } else if (ObjTrovato[item].Type === 'checkbox') {
          if (ObjTrovato[item].Ordine) {
            //console.log('checkbox con ordine', ObjTrovato[item].Value)
            NuovoObj[item] = ObjTrovato[item].Value
          } else {
            if (Array.isArray(ObjTrovato[item].Value)) {
              //console.log('checkbox con ordine', ObjTrovato[item])

              NuovoObj[item] = ObjTrovato[item].Value
            } else {
              NuovoObj[item] = String(ObjTrovato[item].Value || '')
                .split(',')
                .map((text: string) => text.trim())
                .filter((text: string) => text !== '')
                .map((text: string) => ({ text, value: true }))
            }
          }
        } else {
          NuovoObj[item] = ObjTrovato[item].Value
        }
      })
      if (param.Tipo != 'Salva') {
        Obj.value = NuovoObj
        Use().Assegna(NuovoObj)
      }
    }
    if (param.Tipo === 'AbilitaAggiungi') {
      //console.log('abilitaaggiungi')
      const OggettoKeyValue: { [key: string]: any } = {}
      Object.keys(props.ProssimoElemento)
        .map((item) => {
          return { [item]: props.ProssimoElemento[item].Prossimo }
        })
        .forEach((item) => {
          Object.assign(OggettoKeyValue, item)
        })
      Obj.value = JSON.parse(JSON.stringify(OggettoKeyValue))
      Use().Assegna(JSON.parse(JSON.stringify(OggettoKeyValue)))
    }
    //console.log('BTNAzione', param)
    switch (param.Tipo) {
      case 'AbilitaAggiungi':
        TestModificaElimina.value = 'I'
        IdAggiungiModificaElimina.value = '0'
        ArrayIdEliminazione.value = []
        break
      case 'AbilitaModifica':
        TestModificaElimina.value = 'M'
        IdAggiungiModificaElimina.value = param.Id!
        ArrayIdEliminazione.value = []
        break
      case 'AbilitaElimina':
        TestModificaElimina.value = 'E'
        IdAggiungiModificaElimina.value = param.Id!
        ArrayIdEliminazione.value[0] = param.Id!
        setTimeout(() => {
          const element = document.getElementById(param.Id!) as HTMLInputElement
          if (element) {
            element.checked = true
            element.disabled = true
          }
        }, 0)
        break
      case 'EliminaDefinitivamente':
        props.pinia.Elimina(param.Id).then(() => AzzeraAzione())
        break
      case 'Salva':
        if (Use().ObjStore['Nessuno']) {
          props.pinia.Aggiungi(Use().ObjStore).then(() => AzzeraAzione())
        } else {
          Object.keys(Use().ObjStore).forEach((item) => {
            if (Use().ObjStore[item] === '#') {
              Use().ObjStore[item] = ''
            }
          })
          //console.log('salva', Use().ObjStore)
          /*
                    console.log('salva', elemento)
                    if (elemento) {
                      const [key, elenco] = elemento

                      Use().ObjStore[key] = elenco
                         .filter((el) => el.value !== false)
                        .map((el) => el.text)
                        .join(', ')
                    }*/
          ///console.log('salva', Use().ObjStore)

          if (Obj.value.Id != '0') {
            //console.log('Aggiorna', Use().ObjStore)
            props.pinia.Aggiorna(Use().ObjStore).then(() => {
              //console.log(ObjTrovato.Id.Value, props.items[0])
              AzzeraAzione()
              Use().ObjStore = {}
            })
          } else {
            //console.log(Use().ObjStore)

            props.pinia.Aggiungi(Use().ObjStore).then(() => {
              AzzeraAzione()
              Use().ObjStore = {}
            })
          }
        }
      case 'Annulla':
        AzzeraAzione()
        break
      default:
        break
    }
    //console.log('BTNAzione', param, TestModificaElimina.value, IdAggiungiModificaElimina.value)
  }

  const AggiungiRecord = (obj: any, index: number) => {
    const abc: { [x: string]: any } = {}
    console.log('aggiungi record', obj, index)
    Object.keys(obj).forEach((item) => {
      abc[item] = obj[item].Value
    })

    if (Use().IdCategoriaNuovoMovimento[index]) {
      abc['IdCategoria'] = Use().IdCategoriaNuovoMovimento[index]
    }
    console.log('aggiungi', abc)
    props.pinia.Aggiungi(abc).then(() => AzzeraAzione())
  }
  const Data_ggmmaaaa_aaaammgg = (data: string) => {
    const [gg, mm, aaaa] = data.split('/')
    return `${aaaa}-${mm}-${gg}`
  }
  const VerificaEsiste = (objdainserire: { [x: string]: any }) => {
    let Esiste = false
    let CampoDaEscludere = ''
    Object.keys(objdainserire).forEach((item) => {
      if (objdainserire[item].Array) {
        CampoDaEscludere = item
      }
    })
    let etichetta = ''
    let DataIniziale: number | Date = 0
    let DataFinale: number | Date = 0
    let Range: number[] = []
    Object.keys(objdainserire).forEach((item) => {
      if (objdainserire[item].ControllaIntervallo) {
        if (objdainserire[item].Type === 'date') {
          etichetta = item
          const DataMovimentoDaVerificare = new Date(objdainserire[item].Value)
          DataIniziale = new Date(DataMovimentoDaVerificare)
          DataIniziale.setDate(DataIniziale.getDate() - objdainserire[item].ControllaIntervallo)
          DataFinale = new Date(DataMovimentoDaVerificare)
          DataFinale.setDate(DataFinale.getDate() + objdainserire[item].ControllaIntervallo)
        }

        Range = props.pinia.getElenco.filter((itemp: any) => {
          const Data = new Date(Data_ggmmaaaa_aaaammgg(itemp[etichetta])).getTime()
          if (Data > Number(DataIniziale) && Data < Number(DataFinale)) {
            return true
          }
        })
      }
    })
    Range.forEach((element: any) => {
      const trovato: boolean[] = []
      let n = 0
      Object.keys(objdainserire).forEach((item) => {
        if (item != 'Id' && item != etichetta && item != CampoDaEscludere) {
          n++
          if (element[item] === objdainserire[item].Value) {
            trovato.push(true)
          } else {
            trovato.push(false)
          }
        }
      })
      let conta = 0
      trovato.forEach((it) => {
        if (it) {
          conta++
        }
      })
      if (n === conta) {
        Esiste = true
      }
    })
    return Esiste ? 'BTNDisabilitato' : 'BTNSalva'
  }

  const AzzeraAzione = () => {
    IdAggiungiModificaElimina.value = ''
    TestModificaElimina.value = 'M'
  }
  const ClassRiga = computed(() => {
    return (item: any) => {
      return IdAggiungiModificaElimina.value === item
        ? TestModificaElimina.value === 'E'
          ? 'FaseDiElimina'
          : 'FaseDiModifica'
        : ArrayIdEliminazione.value.includes(item)
          ? 'FaseDiElimina'
          : ''
    }
  })

  const ValidareCampi = computed(() => {
    let tmp = false
    const buffer: string[] = []
    Object.keys(props['items'][0]).forEach((item) => {
      if (props['items'][0][item].Valido) {
        if (!Use().ObjStore[item] || Use().ObjStore[item] === '') {
          tmp = true
        }
        if (props['items'][0][item].Type === 'select') {
          if (Use().ObjStore[item] === 'Tabella vuota') {
            tmp = true
          }
        }
      }
      if (props['items'][0][item].Controlla2Campi) {
        buffer.push(Use().ObjStore[item] ? Use().ObjStore[item] : '0')
      }
    })
    if (buffer.length > 0) {
      if (!tmp) {
        if (
          (parseInt(buffer[0] ?? '0') === 0 && parseInt(buffer[1] ?? '0') != 0) ||
          (parseInt(buffer[0] ?? '0') != 0 && parseInt(buffer[1] ?? '0') === 0)
        ) {
        } else {
          tmp = true
        }
      }
    }
    return tmp
  })

  const AbilitaCampo = (item: object, n: number) => {
    if (Use().ObjStore[Object.keys(Use().ItemsStore[0])[n]!] === '#') {
      Use().ObjStore[Object.keys(Use().ItemsStore[0])[n]!] = ''
    } /*else {
      Use().ObjStore[Object.keys(Use().ItemsStore[0])[n]!] = ''
    } */
  }
  const VerificaEliminazione = computed(() => {
    return (Id: string) => {
      let tmp = false
      if (props.piniaverifica) {
        tmp = props.piniaverifica.getVerifica(Id)
      }
      return tmp
    }
  })

  const AssegnaValoreCombo = (event: Event, nonso: unknown, index: string = '') => {
    //console.log(index)
    Use().IdCategoriaNuovoMovimento[index] = (event.target as HTMLSelectElement).value
  }

  const IdComboNome = (obj: { Array?: { value: unknown; text: string }[]; Value: unknown }) => {
    let elemento
    if (obj.Array) {
      elemento = obj.Array.find((item) => {
        if (item.value === obj.Value) {
          return item
        }
      })
    }
    return elemento ? elemento.text : ''
  }

  const ArrayIdNomi = (obj: {
    Array: { Id: unknown; text: string }[]
    Value: unknown
  }) => {
    //console.log('ArrayIdNomi obj:', obj.Value)
    if (!obj.Value) {
      return ''
    }
    if (Array.isArray(obj.Value)) {
      //console.log('ArrayIdNomi obj.Array is array:', obj.Value)
      const ritorno = obj.Value.map(element => {
        //console.log('ArrayIdNomi element:', element)
        return obj.Array.find((a) => a.Id === element.text)?.text
      });
      return ritorno.join(', ')
    }
    const ArrayValue = String(obj.Value ?? '').split(',')
    const ritorno = ArrayValue.map((item: any) => {
      const elemento = obj.Array.find((item2: any) => String(item2.Id) === item.trim())

      return elemento?.text
    })

    //console.log('arrayidnomi', ritorno)

    return ritorno.filter(Boolean).join(', ')
  }

  const ControllaCampoSoloInserimento = (item: { [key: string]: { Value: unknown } }) => {
    const key = Object.keys(item)[6]
    return !key || !item[key]?.Value
  }

  const CheckFiltro = (Intestazione: { [key: string]: { Filtro?: boolean; Etichetta?: string } }) => {
    const tmp: string[] = []
    if (Intestazione) {
      Object.keys(Intestazione).forEach((item) => {
        if (Intestazione[item]?.Filtro) {
          const etichetta = Intestazione[item]?.Etichetta
          if (etichetta) {
            tmp.push(etichetta)
          } else {
            tmp.push(item)
          }
        }
      })
    }
    return tmp
  }
  const Filtro = ref<unknown[]>([])
  const BoolFiltro = (
    item: Record<string, unknown>,
    boolf: Array<{ Nome: string; Valore: string }>,
    pross: Record<string, { Record?: { Dati?: Array<{ Campo3: string; Id: unknown }> } }>,
  ) => {
    let tmp = true
    boolf.forEach((itemfiltro) => {
      if (itemfiltro.Valore !== '') {
        const dati = pross[itemfiltro.Nome]?.Record?.Dati
        if (dati) {
          const tr = dati.filter((record) => {
            return record.Campo3.substr(0, itemfiltro.Valore.length) === itemfiltro.Valore
          })
          tmp = tmp && tr.some((record) => record.Id === item[itemfiltro.Nome])
        } else {
          const value = item[itemfiltro.Nome]
          tmp =
            tmp &&
            typeof value === 'string' &&
            value.substr(0, itemfiltro.Valore.length) === itemfiltro.Valore
        }
      }
    })
    return tmp
  }

  /////////////////
  const formatEuro = (amount: number) => {
    let numreturn = new Intl.NumberFormat('it-IT', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount)
    numreturn = numreturn === 'NaN' ? '' : numreturn
    return numreturn
  }
  const DatiCombo = (
    dati: Record<string, unknown>[],
    elemento: number[] | null | undefined,
    label: string,
  ) => {
    let tmp: Array<{ text: string; value: string }> = []
    let ArrayTmp: Array<{ text: string; value: string }> = []
    let Stringa = ''
    if (elemento) {
      dati.forEach((_item, index) => {
        elemento.forEach((campoIndex) => {
          const Campo = Object.keys(dati[0] ?? {})[campoIndex]
          if (Campo !== undefined) {
            Stringa += (dati[index] ?? {})[Campo] + ' '
          }
        })
        ArrayTmp.push({
          text: Stringa,
          value: String((dati[index] ?? {})['Id']),
        })
        Stringa = ''
      })
    }
    ArrayTmp = ArrayTmp.sort((a, b) => {
      if (a.text < b.text) {
        return -1
      } else if (a.text > b.text) {
        return 1
      }
      return 0
    })
    tmp = [{ text: label, value: 'Tabella vuota' }, ...ArrayTmp]
    return tmp
  }

  const OrdinamentoColonna = (elemento: number, array: any[]) => {
    if (elemento === 0) return array

    return [...array].sort((a, b) => {
      const chiave = Object.keys(a)[elemento]
      if (chiave === undefined) return 0

      const aValue = a[chiave].Value
      const bValue = b[chiave].Value

      if (aValue < bValue) return -1
      if (aValue > bValue) return 1
      return 0
    })
  }
  return {
    Intestazione,
    IdAggiungiModificaElimina,
    TestModificaElimina,
    Obj,
    ConvertiDataInglese,
    BTNAzione,
    ClassRiga,
    ValidareCampi,
    AbilitaCampo,
    VerificaEliminazione,
    VerificaEsiste,
    AssegnaValoreCombo,
    IdComboNome,
    ArrayIdNomi,
    AggiungiRecord,
    ControllaCampoSoloInserimento,
    ///////////////////
    formatEuro,
    DatiCombo,
    OrdinamentoColonna,
    CheckFiltro,
    Filtro,
    BoolFiltro,
    ArrayIdEliminazione,
    CheckGruppoDaEliminare,
    EliminaGruppo,
  }
}
