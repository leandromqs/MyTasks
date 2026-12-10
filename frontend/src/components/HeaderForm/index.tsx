import logo from '../../assets/logo.svg'
import { HeaderContainer, FormInput, FormButton } from './styles'

const HeaderForm = () => {
  return (
    <HeaderContainer>
      <h1>
        <img src={logo} alt="My Taks" />
      </h1>
      <FormInput
        type="text"
        name=""
        id=""
        placeholder="Adicione uma tarefa..."
      />
      <FormButton>Adicionar +</FormButton>
    </HeaderContainer>
  )
}

export default HeaderForm
