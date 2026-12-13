import type { Tarefa } from '../../types/TarefaType'
import {
  ItemContainer,
  ButtonItem,
  ButtonContainer,
  InputRadio
} from './styles'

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
        <InputRadio
          type="radio"
          onClick={() => onToggle(tarefa.id, !tarefa.completa)}
          isCompleta={tarefa.completa}
        />
        <h3>{children}</h3>
      </ButtonContainer>
      <ButtonItem onClick={() => onDelete(tarefa.id)}>Excluir</ButtonItem>
    </ItemContainer>
  )
}

export default TarefaItem
