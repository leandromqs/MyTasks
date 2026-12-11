import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  h1 {
    display: flex;
    img {
      width: 140px;
    }
  }
`

export const FormInput = styled.input`
  width: 64%;
  padding: 8px;
  border-radius: 80px;
  border: none;
  background-color: ${variaveis.bgInput};
  color: ${variaveis.branco};

  &::placeholder {
    color: #c5c5c5;
  }
  &:hover {
    background-color: color-mix(${variaveis.bgInput}, white 05%);
  }
  &:focus {
    outline: 2px solid ${variaveis.azul};
  }
`

export const FormButton = styled.button`
  background-color: ${variaveis.azul};
  color: ${variaveis.branco};
  border: none;
  border-radius: 80px;
  font-weight: 700;
  padding: 8px 24px;
  cursor: pointer;
  transition: 0.4s ease-in-out;

  &:hover {
    background-color: color-mix(${variaveis.azul}, white 10%);
    transform: scale(1.05);
  }
`
