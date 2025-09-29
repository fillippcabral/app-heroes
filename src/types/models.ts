export interface Superpower {
  id: number
  nome: string
}

export interface HeroResponse {
  id: number
  nome: string
  nomeHeroi: string
  dataNascimento: string
  altura: number
  peso: number
  superpoderes: Superpower[]
}

export interface CreateHeroRequest {
  nome: string
  nomeHeroi: string
  dataNascimento: string
  altura: number
  peso: number
  superpoderesIds: number[]
}

export type UpdateHeroRequest = CreateHeroRequest