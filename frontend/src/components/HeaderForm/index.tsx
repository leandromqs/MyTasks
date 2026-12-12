import { useState, type SubmitEvent } from 'react'
import { createTarefa } from '../../services/TarefasService'
import logo from '../../assets/logo.svg'
import { HeaderContainer, Form, FormInput, FormButton } from './styles'

const HeaderForm = () => {
  const [titulo, setTitulo] = useState('')

  function submitTarefa(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    createTarefa(titulo)
    setTitulo('')
  }
  return (
    <HeaderContainer>
      <h1>
        <img src={logo} alt="My Taks" />
      </h1>
      <Form onSubmit={submitTarefa}>
        <FormInput
          type="text"
          placeholder="Adicione uma tarefa..."
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />
        <FormButton type="submit">Adicionar +</FormButton>
      </Form>
    </HeaderContainer>
  )
}

export default HeaderForm
