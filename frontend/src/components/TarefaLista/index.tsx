import TarefaItem from '../TarefaItem'
// import { ListaContainer, Titulo } from './styles'

const TarefaLista = () => {
  return (
    <div>
      <h2>Suas tarefas</h2>
      <ul>
        <TarefaItem />
        <TarefaItem />
        <TarefaItem />
        <TarefaItem />
      </ul>
    </div>
  )
}

export default TarefaLista
