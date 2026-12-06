import type { TierList } from "../../types"
import { timeAgo } from "../../utils/formatDate"
import { MiniTierList } from "../MiniTierList"
import styles from "./styles.module.css"

type ListCardsProps ={
    list: TierList
}


export function ListCards({list}: ListCardsProps){

    return (
        <div key={list.id} className={styles.card}>
            <div className={styles.miniTierList}>
                <MiniTierList list={list} />
            </div>
            <div className={styles.label}>
                <div className={styles.info}>
                    <h3 className={styles.titulo}>{list.title}</h3>
                    <p className={styles.meta}>
                        {Object.keys(list.items).length} {Object.keys(list.items).length === 1 ? 'manhwa' : 'manhwas'}, editada {timeAgo(list.updatedAt)}
                    </p>
                </div>
                <div className={styles.actions}>
                    <p>...</p>
                </div>
            </div>
        </div>
    )
}