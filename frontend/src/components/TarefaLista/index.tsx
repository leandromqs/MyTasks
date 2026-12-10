import { TarefasContainer, Titulo } from '../../styles/styles'
import TarefaItem from '../TarefaItem'

const TarefaLista = () => {
  return (
    <TarefasContainer>
      <Titulo>Suas tarefas</Titulo>
      <ul>
        <TarefaItem />
        <TarefaItem />
        <TarefaItem />
        <TarefaItem />
      </ul>
    </TarefasContainer>
  )
}

export default TarefaLista
