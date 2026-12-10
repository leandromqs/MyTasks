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
  padding: 40px 0;
  margin: 0 auto;
`
