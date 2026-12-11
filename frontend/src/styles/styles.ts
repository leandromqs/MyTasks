import styled, { createGlobalStyle } from 'styled-components'
import variaveis from './variaveis'

export const GlobalStyle = createGlobalStyle`
*{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: sans-serif;
}

body{
  color: #f4f4f4;
  background-color: ${variaveis.bg};
  min-height: 100vh;
}
`
export const Container = styled.div`
  max-width: 960px;
  display: flex;
  justify-content: center;
  flex-direction: column;
  padding: 24px;
  margin: 0 auto;
`

export const TarefasContainer = styled.div`
  width: 100%;
  background-color: ${variaveis.bgSuasTask};
  padding: 16px;
  border-radius: 16px;
  margin-top: 20px;
`

export const Titulo = styled.h2`
  font-size: 16px;
  font-weight: 600;
  color: #fff;
`

export const ItemContainer = styled.li`
  display: flex;
  justify-content: space-between;
  background-color: #313131;
  border: 1px solid #444444;
  margin: 8px 0;
  padding: 6px 8px;
  border-radius: 8px;
  font-size: 12px;
  h3 {
    margin-right: 16px;
    font-weight: 400;
    color: ${variaveis.branco};
  }

  input {
    appearance: none;
    -webkit-appearance: none;
    width: 18px;
    height: 18px;
    place-content: center;
    border-radius: 50%;
    background-color: ${variaveis.branco};
    cursor: pointer;

    &:hover {
      border: 1px solid ${variaveis.azul};
    }
  }
`
