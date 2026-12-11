import type { Tarefa } from '../types/TarefaType'

const API_URL = 'http://192.168.1.55:5000/api/'

export async function getTarefas(): Promise<Tarefa[]> {
  const response = await fetch(`${API_URL}/tarefas`)

  if (!response.ok) {
    throw new Error('Erro ao buscar tarefas')
  }

  return response.json()
}
