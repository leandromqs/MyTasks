import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

type Props = {
  isCompleta: boolean
}

export const ItemContainer = styled.li`
  display: flex;
  justify-content: space-between;
  background-color: ${variaveis.tarefaContainer};
  border: 1px solid #444444;
  margin: 8px 0;
  padding: 6px 8px;
  border-radius: 8px;
  font-size: 12px;
  width: 100%;

  h3 {
    overflow-wrap: anywhere;
    margin-right: 8px;
    font-weight: 400;
    color: ${variaveis.branco};
  }
`

export const ButtonContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`

export const ButtonItem = styled.button`
  background-color: transparent;
  color: color-mix(${variaveis.branco}, black 10%);
  padding: 2px 8px;
  border: 1px solid color-mix(${variaveis.branco}, black 10%);
  border-radius: 8px;
  cursor: pointer;
  font-size: 12px;

  &:hover {
    background-color: color-mix(${variaveis.branco}, black 10%);
    color: ${variaveis.tarefaContainer};
  }
`

export const InputRadio = styled.input<Props>`
  appearance: none;
  -webkit-appearance: none;
  width: 18px;
  height: 18px;
  place-content: center;
  border-radius: 50%;
  background-color: ${({ isCompleta }) => (isCompleta ? variaveis.azul : variaveis.branco)};
  cursor: pointer;
  flex-shrink: 0;

  &:hover {
    background-color: color-mix(${variaveis.azul}, white 10%);
  }
`
