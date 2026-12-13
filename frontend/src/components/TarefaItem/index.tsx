import type { Tarefa } from '../../types/TarefaType'
import { ItemContainer, ButtonItem, ButtonContainer } from './styles'

type Props = {
  tarefa: Tarefa
  children: string
  onToggle: (id: number, completa: boolean) => Promise<void>
  onDelete: (id: number) => Promise<void>
}

const TarefaItem = ({ children, tarefa, onToggle, onDelete }: Props) => {
  return (
    <ItemContainer>
      <ButtonContainer>
        <input
          type="radio"
          onClick={() => onToggle(tarefa.id, !tarefa.completa)}
        />
        <h3>{children}</h3>
      </ButtonContainer>
      <ButtonItem onClick={() => onDelete(tarefa.id)}>Exluir</ButtonItem>
    </ItemContainer>
  )
}

export default TarefaItem
