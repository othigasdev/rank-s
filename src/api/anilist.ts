import type { SearchVariables } from "../types"

const ANILIST_URL = "https://graphql.anilist.co"

export const SEARCH_QUERY = `
  query (
    $page: Int
    $perPage: Int
    $sort: [MediaSort]
    $status: MediaStatus
    $startDateGreater: FuzzyDateInt
  ) {
    Page(page: $page, perPage: $perPage) {
      pageInfo {
        hasNextPage
      }
      media(
        type: MANGA
        countryOfOrigin: "KR"
        isAdult: false
        sort: $sort
        status: $status
        startDate_greater: $startDateGreater
      ) {
        id
        title {
          english
          romaji
        }
        coverImage {
          large
          color
        }
        averageScore
      }
    }
  }
`

export class AniListError extends Error {
    status: number
    retryAfter: number | null

    constructor(message: string, status: number, retryAfter: number | null = null) {
        super(message)
        this.name = "AniListError"
        this.status = status
        this.retryAfter = retryAfter
    }
}

export async function anilistRequest<T>(
    query: string,
    variables: SearchVariables = {},
    signal?: AbortSignal,
): Promise<T> {
    const response = await fetch(ANILIST_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
        body: JSON.stringify({ query, variables }),
        signal,
    })

    if (!response.ok) {
        const retryAfter = Number(response.headers.get("Retry-After")) || null
        throw new AniListError(`A AniList respondeu ${response.status}`, response.status, retryAfter)
    }

    const json = await response.json()

    if (json.errors?.length) {
        throw new AniListError(json.errors[0].message, response.status)
    }

    return json.data as T
}
