import { ItemContainer, ButtonItem, ButtonContainer } from './styles'

type Props = {
  titulo: string
}

const TarefaItem = () => {
  return (
    <ItemContainer>
      <ButtonContainer>
        <input type="radio" />
        <h3>Pesquisar como sonegar imposto</h3>
      </ButtonContainer>
      <ButtonItem>Exluir</ButtonItem>
    </ItemContainer>
  )
}

export default TarefaItem
