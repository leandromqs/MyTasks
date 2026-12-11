import { createContext, useState } from 'react'

type TituloContextProps = {
  titulo: string
  setTitulo: (titulo: string) => void
}

type TituloContextProviderProps = {
  children: React.ReactNode
}

const TituloContext = createContext({} as TituloContextProps)

export const TituloProvider = ({ children }: TituloContextProviderProps) => {
  const [titulo, setTitulo] = useState<string>('')
  return (
    <TituloContext.Provider
      value={{
        titulo,
        setTitulo
      }}
    >
      {children}
    </TituloContext.Provider>
  )
}

export default TituloContext
