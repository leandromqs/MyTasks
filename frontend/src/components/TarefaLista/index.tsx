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
        <TarefaItem></TarefaItem>
      </ul>
    </TarefasContainer>
  )
}

export default TarefaLista
