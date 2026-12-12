import { useState, useEffect } from 'react'
import type { Tarefa } from './types/TarefaType'
import {
  getTarefas,
  updateTarefa,
  deleteTarefa
} from './services/TarefasService'
import { useTitulo } from './context/TituloContext'

import HeaderForm from './components/HeaderForm'
import TarefaLista from './components/TarefaLista'
import { GlobalStyle } from './styles/styles'
import { Container } from './styles/styles'

function App() {
  const [falseTarefas, setFalseTarefas] = useState<Tarefa[]>([])
  const [trueTarefas, setTrueTarefas] = useState<Tarefa[]>([])
  const [error, setError] = useState('')
  const [estaCarregando, setEstaCarregando] = useState(true)

  async function carregarTarefas() {
    try {
      const dados = await getTarefas()
      setFalseTarefas(dados.filter((tarefa) => tarefa.completa === false))
      setTrueTarefas(dados.filter((tarefa) => tarefa.completa === true))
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
        <TarefaLista titulo="Suas Tarefas" tarefas={falseTarefas} />
        <TarefaLista titulo="Concluídas" tarefas={trueTarefas} />
      </Container>
    </>
  )
}

export default App
