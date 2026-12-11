import HeaderForm from './components/HeaderForm'
import TarefaListaOK from './components/TarefaListaOK'
import TarefaLista from './components/TarefaLista'
import { GlobalStyle } from './styles/styles'
import { Container } from './styles/styles'

function App() {
  return (
    <>
      <GlobalStyle />
      <Container>
        <HeaderForm />
        <TarefaLista />
        <TarefaListaOK />
      </Container>
    </>
  )
}

export default App
