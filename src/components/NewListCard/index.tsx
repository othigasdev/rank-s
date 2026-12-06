import { Plus } from "lucide-react"
import { createList } from "../../state/defaults"
import { MiniTierList } from "../MiniTierList"
import styles from "./styles.module.css"

type NewListCardProps = {
    onCreate: () => void
}
const listaVazia = createList()

export function NewListCard({ onCreate }: NewListCardProps) {
    return (
        <button type="button" className={styles.card} onClick={onCreate}>
            <MiniTierList list={listaVazia} vazia />
            <div className={styles.info}>
                <span className={styles.titulo}>
                    <Plus size={18} aria-hidden="true" />
                    Nova tier list
                </span>
                <span className={styles.meta}>Começa com as faixas S, A, B, C e D</span>
            </div>
        </button>
    )
}
