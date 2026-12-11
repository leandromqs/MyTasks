import type { Tarefa } from '../types/TarefaType'

const API_URL = 'http://192.168.1.55:5000/api/'

export async function getTarefas(): Promise<Tarefa[]> {
  const response = await fetch(`${API_URL}/tarefas`)

  if (!response.ok) {
    throw new Error('Erro ao buscar tarefas')
  }
  return response.json()
}

export async function createTarefa(titulo: string): Promise<void> {
  const response = await fetch(`${API_URL}/tarefas`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ titulo })
  })

  if (!response.ok) {
    throw new Error('Erro ao criar terefa')
  }
}

export async function updateTarefa(
  id: number,
  completa: boolean
): Promise<void> {
  const response = await fetch(`${API_URL}/tarefas/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ completa })
  })

  if (!response.ok) {
    throw new Error('Erro ao atualizar a tarefa')
  }
}

export async function deleteTarefa(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/tarefas/${id}`, {
    method: 'DELETTE'
  })

  if (!response.ok) {
    throw new Error('Erro ao deletar tarefa')
  }
}
