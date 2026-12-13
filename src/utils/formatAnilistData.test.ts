import { describe, expect, it } from "vitest"
import type { AniListMedia } from "../types"
import { toItem } from "./formatAnilistData"

const semInglesComNota: AniListMedia = {
    id: 214453,
    title: {
        english: null,
        romaji: "Prologue-eseo 30-nyeoni Heulleotda",
    },
    coverImage: {
        large: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx214453-dBlfhFxso8j7.jpg",
        color: "#e49328",
    },
    averageScore: 74,
}

const semInglesSemNota: AniListMedia = {
    id: 220979,
    title: {
        english: null,
        romaji: "Jeonjik Moksaga Isegyeeseo Saraganeun Beop",
    },
    coverImage: {
        large: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx220979-P83p7xyS4z3F.jpg",
        color: "#43c9e4",
    },
    averageScore: null,
}

const comIngles: AniListMedia = {
    id: 1,
    title: { english: "Título em inglês", romaji: "Romaji" },
    coverImage: { large: "capa.jpg", color: "#000000" },
    averageScore: 80,
}

const semCapa: AniListMedia = {
    id: 2,
    title: { english: null, romaji: "Sem capa" },
    coverImage: { large: null, color: null },
    averageScore: null,
}

describe("toItem", () => {
    it("transforma um manhwa real da AniList num Item", () => {
        expect(toItem(semInglesComNota)).toEqual({
            id: 214453,
            title: "Prologue-eseo 30-nyeoni Heulleotda",
            cover: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/bx214453-dBlfhFxso8j7.jpg",
            color: "#e49328",
            score: 7.4,
        })
    })

    it("mantém a nota nula quando a AniList não tem nota", () => {
        expect(toItem(semInglesSemNota).score).toBe(null)
    })

    it("usa o romaji quando não há título em inglês", () => {
        expect(toItem(semInglesSemNota).title).toBe("Jeonjik Moksaga Isegyeeseo Saraganeun Beop")
    })

    it("prefere o título em inglês quando ele existe", () => {
        expect(toItem(comIngles).title).toBe("Título em inglês")
    })

    it("divide a nota por 10", () => {
        expect(toItem(comIngles).score).toBe(8)
    })

    it("aceita capa e cor nulas", () => {
        const item = toItem(semCapa)
        expect(item.cover).toBe(null)
        expect(item.color).toBe(null)
    })
})
