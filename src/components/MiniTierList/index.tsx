import type { TierList } from "../../types"
import styles from "./styles.module.css"

type MiniTierListProps = {
    list: TierList
    vazia?: boolean
}

const MAX_CAPAS_POR_FAIXA = 12

export function MiniTierList({ list, vazia = false }: MiniTierListProps) {
    return (
        <div className={`${styles.mini} ${vazia ? styles.vazia : ""}`} aria-hidden="true">
            {list.tiers.map((tier) => (
                <div key={tier.id} className={styles.linha}>
                    <span className={styles.cor} style={{ backgroundColor: tier.color }} />

                    {tier.itemIds.slice(0, MAX_CAPAS_POR_FAIXA).map((id) => {
                        const item = list.items[id]
                        if (!item) return null

                        const fundo = { backgroundColor: item.color ?? undefined }

                        return item.cover ? (
                            <img
                                key={id}
                                className={styles.capa}
                                src={item.cover}
                                alt=""
                                loading="lazy"
                                style={fundo}
                            />
                        ) : (
                            <span key={id} className={styles.capa} style={fundo} />
                        )
                    })}
                </div>
            ))}
        </div>
    )
}
