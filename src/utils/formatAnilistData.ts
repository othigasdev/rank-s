import type { AniListMedia, Item } from "../types"

export function toItem(media: AniListMedia): Item {
    const title = media.title.english ?? media.title.romaji ?? "Sem título"
    const score = media.averageScore !== null ? media.averageScore / 10 : null

    return {
        id: media.id,
        title,
        cover: media.coverImage.large,
        color: media.coverImage.color,
        score,
    }
}