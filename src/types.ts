export type Item = {
  id: number
  title: string
  cover: string | null
  color: string | null
  score: number | null
}

export type Tier = { 
    id: string; 
    label: string
    color: string
    itemIds: number[] 
}

export type TierList = {
  id: string
  title: string
  createdAt: number
  updatedAt: number
  tiers: Tier[]
  pool: number[]
  items: Record<number, Item>
}

export type Library = {
  order: string[]
  lists: Record<string, TierList>
}

export type TierTemplate = {
    id: string
    title: string
    description: string
    label: string
    variables: {
        sort: string[]
        status?: "FINISHED" | "RELEASING"
        startDateGreater?: number
    }
}

export type ListActions = 
  | { type: "CREATE_LIST", payload: { list: TierList } }
  | { type: "DUPLICATE_LIST", payload: {id: string, newId: string, now: number} }
  | { type: "RENAME_LIST", payload: {id: string, title: string, now: number} }
  | { type: "DELETE_LIST", payload: {id: string} }

export type AniListMedia = {
  id: number
  title: {
    english: string | null
    romaji: string | null
  }
  coverImage: {
    large: string | null
    color: string | null
  }
  averageScore: number | null
}

export type PageResponse = {
  Page: {
    pageInfo: {
      hasNextPage: boolean
    }
    media: AniListMedia[]
  }
}

export type SearchVariables = {
  page?: number
  perPage?: number
  sort?: string[]
  status?: "FINISHED" | "RELEASING"
  startDateGreater?: number
}