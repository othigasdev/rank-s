import { Plus } from "lucide-react"
import { Button } from "../Button"
import styles from "./styles.module.css"

type FirstTierListProps = {
    onCreate: () => void
}

export function FirstTierList({onCreate}: FirstTierListProps){
    return (
        <div className={styles.container}>
            <div className={styles.tiers}>
                <div className={`${styles.tier} ${styles["tier-s"]}`}>
                    <p>S</p>
                </div>
                <div className={`${styles.tier} ${styles["tier-a"]}`}>
                    <p>A</p>
                </div>
                <div className={`${styles.tier} ${styles["tier-b"]}`}>
                    <p>B</p>
                </div>
                <div className={`${styles.tier} ${styles["tier-c"]}`}>
                    <p>C</p>
                </div>
                <div className={`${styles.tier} ${styles["tier-d"]}`}>
                    <p>D</p>
                </div>
            </div>
            <h1 className={styles.titulo}>Monte sua primeira tier list</h1>
            <p className={styles.subtitulo}>Busque manhwas na AniList e arraste cada um para a faixa que ele merece.</p>
            <Button onClick={onCreate} color="primary" icon={<Plus/>} text="Criar minha primeira tier list" />
        </div>
    )
}