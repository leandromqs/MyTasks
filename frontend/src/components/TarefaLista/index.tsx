import { TarefasContainer, Titulo } from './styles'
import type { Tarefa } from '../../types/TarefaType'
import TarefaItem from '../TarefaItem'

type Props = {
  tarefas?: Tarefa[]
  titulo: string
}

const TarefaLista = ({ tarefas, titulo }: Props) => {
  return (
    <TarefasContainer>
      <Titulo>{titulo}</Titulo>
      <ul>
        {tarefas?.map((tarefa) => (
          <TarefaItem key={tarefa.id}>{tarefa.titulo}</TarefaItem>
        ))}
      </ul>
    </TarefasContainer>
  )
}

export default TarefaLista
