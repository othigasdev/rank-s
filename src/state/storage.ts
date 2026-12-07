import type { Library } from "../types"

export const STORAGE_KEY = "library"
const VAZIA: Library = { order: [], lists: {} }

export function loadLibrary(): Library {
  const texto = localStorage.getItem(STORAGE_KEY)
  if (texto === null) return VAZIA
  try {
    const dados = JSON.parse(texto)
    if (Array.isArray(dados?.order) && typeof dados?.lists === "object" && dados.lists !== null) {
      return dados
    }
  } catch {

  }
  return VAZIA
}

export function saveLibrary(library: Library) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(library))
}