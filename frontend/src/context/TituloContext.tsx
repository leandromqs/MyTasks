import { createContext } from 'react'

type TituloContextProps = {
  titulo: string
  setTitulo: (titulo: string) => void
}

type TituloContextProviderProps = {
  children: React.ReactNode
}

const TituloContext = createContext({} as TituloContextProps)

export const TituloProvider = ({ children }: TituloContextProviderProps) => {
  return <TituloContext.Provider value={}>{children}</TituloContext.Provider>
}

export default TituloContext
