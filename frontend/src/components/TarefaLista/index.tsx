import { TarefasContainer, Titulo } from './styles'
import type { Tarefa } from '../../types/TarefaType'
import TarefaItem from '../TarefaItem'

type Props = {
  tarefas?: Tarefa[]
  titulo: string
  onToggle: (id: number, completa: boolean) => Promise<void>
  onDelete: (id: number) => Promise<void>
}

const TarefaLista = ({ tarefas, titulo, onToggle, onDelete }: Props) => {
  return (
    <TarefasContainer>
      <Titulo>{titulo}</Titulo>
      <ul>
        {tarefas?.map((tarefa) => (
          <TarefaItem
            key={tarefa.id}
            onToggle={onToggle}
            onDelete={onDelete}
            tarefa={tarefa}
          >
            {tarefa.titulo}
          </TarefaItem>
        ))}
      </ul>
    </TarefasContainer>
  )
}

export default TarefaLista
