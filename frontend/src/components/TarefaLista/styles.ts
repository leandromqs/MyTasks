import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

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

export const NenhumaTarefa = styled.h3`
  font-size: 14px;
  font-weight: 200;
  margin-top: 8px;
  color: color-mix(${variaveis.branco}, black 10%);
`
