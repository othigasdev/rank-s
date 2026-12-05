import styles from "./styles.module.css"

export function MissingTier() {
    return (
        <div className={styles.faixa} aria-hidden="true">
            <div className={styles.rotulo}>?</div>
            <div className={styles.cartoes}>
                <div className={styles.vaga} />
            </div>
        </div>
    )
}