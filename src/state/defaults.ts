import type { Tier, TierList } from "../types"

export const DEFAULT_TIERS: Pick<Tier, "label" | "color">[] = [
    { label: "S", color: "#FF7F7F" },
    { label: "A", color: "#FFBF7F" },
    { label: "B", color: "#FFDF7F" },
    { label: "C", color: "#BFFF7F" },
    { label: "D", color: "#7FBFFF" },
]

export function createList(title = "Sem título"): TierList {
    const now = Date.now()
    return {
        id: crypto.randomUUID(),
        title,
        createdAt: now,
        updatedAt: now,
        tiers: DEFAULT_TIERS.map((tier) => ({
            ...tier,
            id: crypto.randomUUID(),
            itemIds: [],
        })),
        pool: [],
        items: {},
    }
}
