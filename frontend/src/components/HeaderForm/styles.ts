import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const HeaderContainer = styled.div`
  display: flex;
  width: 100%;
  justify-content: space-between;
  h1 {
    display: flex;
    img {
      width: 140px;
      margin-right: 60px;
    }
  }

  @media (max-width: 768px) {
    display: block;
    align-items: center;
    margin: 0 auto;
    h1 {
      justify-content: center;
      margin-bottom: 24px;
      img {
        width: 140px;
        margin-right: 0;
      }
    }
  }
`

export const Form = styled.form`
  display: flex;
  width: 100%;
  justify-content: space-between;

  @media (max-width: 768px) {
    gap: 16px;
  }
`

export const FormInput = styled.input`
  width: 74%;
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

  @media (max-width: 768px) {
    width: 64%;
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

  @media (max-width: 768px) {
    padding: 4px 16px;
  }
`
