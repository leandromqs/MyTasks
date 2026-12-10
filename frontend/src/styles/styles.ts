import { createGlobalStyle } from "styled-components";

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
  background-color: #2a2a2a;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}
`
