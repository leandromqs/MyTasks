import TarefaItem from "../TarefaItem"
import { ListaContainer } from "./styles"

const TarefaLista = () =>{
  return(
    <ListaContainer>
      <h1>Gerenciador de Tarefas</h1>
    <ul>
      <TarefaItem />
      <TarefaItem />
      <TarefaItem />
      <TarefaItem />
    </ul>
    </ListaContainer>
  )
}

export default TarefaLista
