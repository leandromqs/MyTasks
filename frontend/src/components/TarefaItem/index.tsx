import { ItemContainer, ButtonItem, ButtonContainer } from './styles'

type Props = {
  children: string
}

const TarefaItem = ({ children }: Props) => {
  return (
    <ItemContainer>
      <ButtonContainer>
        <input type="radio" />
        <h3>{children}</h3>
      </ButtonContainer>
      <ButtonItem>Exluir</ButtonItem>
    </ItemContainer>
  )
}

export default TarefaItem
