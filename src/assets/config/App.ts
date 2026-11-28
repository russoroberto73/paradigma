
import { DbBottega } from '@/stores/TabellaStore'
import Menu from '@/components/Menu.vue'
import '@/assets/styles/App.css'

const FirebaseOperatori = DbBottega.TabelleBottega('operatori')
const FirebaseUtenti = DbBottega.TabelleBottega('utenti')
const FirebaseIniziative = DbBottega.TabelleBottega('iniziative')
const FirebaseCalendario = DbBottega.TabelleBottega('calendario')
const FirebaseSettoriGiorno = DbBottega.TabelleBottega('settorigiorno')
const FirebaseFasceOrarie = DbBottega.TabelleBottega('fasceorarie')
const FirebaseIniziativeFasceorarie = DbBottega.TabelleBottega('iniziativefasceorarie')

const Inizializza = () => {
  FirebaseOperatori().Elenco()
  FirebaseUtenti().Elenco()
  FirebaseIniziative().Elenco()
  FirebaseCalendario().Elenco()
  FirebaseSettoriGiorno().Elenco()
  FirebaseFasceOrarie().Elenco()
  FirebaseIniziativeFasceorarie().Elenco()
}
export { Menu, Inizializza }
