import TarefaItem from "../TarefaItem"
import { ListaContainer, Titulo } from "./styles"

const TarefaLista = () =>{
  return(
    <>
    <Titulo>Gerenciador de Tarefas</Titulo>
    <>
      <ListaContainer>
        <TarefaItem />
        <TarefaItem />
        <TarefaItem />
        <TarefaItem />
        <TarefaItem />
        <TarefaItem />
        <TarefaItem />
        <TarefaItem />
      </ListaContainer>
    </>
    </>
  )
}

export default TarefaLista
