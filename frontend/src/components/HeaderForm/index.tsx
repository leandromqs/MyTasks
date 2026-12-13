import { useState, type SubmitEvent } from 'react'

import logo from '../../assets/logo.svg'
import { HeaderContainer, Form, FormInput, FormButton } from './styles'

type Props = {
  onSubmit: (titulo: string) => Promise<void>
}

const HeaderForm = ({ onSubmit }: Props) => {
  const [titulo, setTitulo] = useState('')

  async function submitTarefa(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!titulo.trim()) return
    await onSubmit(titulo.trim())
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
