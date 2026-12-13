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
  color: ${variaveis.branco};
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
export const Carregando = styled.h2`
  font-size: 16px;
  text-align: center;
  margin-top: 20%;
`
