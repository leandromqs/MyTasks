import { useState, useEffect } from 'react'
import type { Tarefa } from './types/TarefaType'
import { getTarefas } from './services/TarefasService'

import HeaderForm from './components/HeaderForm'
import TarefaLista from './components/TarefaLista'
import { GlobalStyle } from './styles/styles'
import { Container } from './styles/styles'

function App() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([])
  const [error, setError] = useState('')
  const [estaCarregando, setEstaCarregando] = useState(true)

  async function carregarTarefas() {
    try {
      const dados = await getTarefas()
      setTarefas(dados)
      setError('')
    } catch {
      setError('Não foi possível recuperar dados')
    } finally {
      setEstaCarregando(false)
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    carregarTarefas()
  }, [])

  return (
    <>
      <GlobalStyle />
      <Container>
        <HeaderForm />
        <TarefaLista titulo="Suas Tarefas" tarefas={tarefas} />
        <TarefaLista titulo="Concluídas" tarefas={tarefas} />
      </Container>
    </>
  )
}

export default App
