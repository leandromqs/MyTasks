import HeaderForm from './components/HeaderForm'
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
      </Container>
    </>
  )
}

export default App
