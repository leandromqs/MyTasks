import { useState, useEffect } from 'react'
import type { Tarefa } from './types/TarefaType'
import {
  getTarefas,
  createTarefa,
  updateTarefa,
  deleteTarefa
} from './services/TarefasService'

import HeaderForm from './components/HeaderForm'
import TarefaLista from './components/TarefaLista'
import { Carregando, GlobalStyle } from './styles/styles'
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

  async function handleCreate(titulo: string) {
    try {
      await createTarefa(titulo)
      await carregarTarefas()
      setError('')
    } catch {
      setError('Não foi possível cadastrar a tarefa')
      throw new Error('Erro ao cadastrar a tarefa')
    }
  }

  async function handleToggle(id: number, completa: boolean) {
    try {
      await updateTarefa(id, completa)
      await carregarTarefas()
      setError('')
    } catch {
      setError('Erro ao atualizar a tarefa')
      throw new Error('Erro ao atualizar a tarefa')
    }
  }

  async function handleDelete(id: number) {
    try {
      await deleteTarefa(id)
      await carregarTarefas()
      setError('')
    } catch {
      setError('Erro ao deletar a tarefa')
      throw new Error('Erro ao deletar a tarefa')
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
        <HeaderForm onSubmit={handleCreate} />

        {error && <Carregando>{error}</Carregando>}

        {estaCarregando ? (
          <Carregando>Carregando suas tarefas...</Carregando>
        ) : (
          <div>
            <TarefaLista
              titulo="Suas Tarefas"
              tarefas={falseTarefas}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
            <TarefaLista
              titulo="Concluídas"
              tarefas={trueTarefas}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          </div>
        )}
      </Container>
    </>
  )
}

export default App
