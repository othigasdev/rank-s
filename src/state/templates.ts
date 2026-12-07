import type { TierTemplate } from "../types"

export const TEMPLATE_SIZE = 30

export function buildTemplates(ano: number = new Date().getFullYear()): TierTemplate[] {
    return [
        {
            id: "populares",
            title: "Os 30 mais populares",
            description: "Os mais lidos de todos os tempos na AniList",
            label: "TOP\n30",
            variables: { sort: ["POPULARITY_DESC"] },
        },
        {
            id: "em-alta",
            title: "Em alta agora",
            description: "O que mais está sendo lido nos últimos dias",
            label: "EM\nALTA",
            variables: { sort: ["TRENDING_DESC"] },
        },
        {
            id: "melhores-notas",
            title: "Os mais bem avaliados",
            description: "As maiores notas dadas pela comunidade",
            label: "NOTA\nALTA",
            variables: { sort: ["SCORE_DESC"] },
        },
        {
            id: "lancados-do-ano",
            title: `Lançados em ${ano}`,
            description: "As estreias deste ano, das mais lidas para as menos",
            label: String(ano),
            variables: { sort: ["POPULARITY_DESC"], startDateGreater: ano * 10000 },
        },
        {
            id: "finalizados",
            title: "Finalizados",
            description: "Histórias completas, para ler do começo ao fim",
            label: "JÁ\nACABOU",
            variables: { sort: ["POPULARITY_DESC"], status: "FINISHED" },
        },
        {
            id: "em-lancamento",
            title: "Em lançamento",
            description: "Ainda com capítulos novos saindo",
            label: "SAINDO\nAGORA",
            variables: { sort: ["POPULARITY_DESC"], status: "RELEASING" },
        },
    ]
}
