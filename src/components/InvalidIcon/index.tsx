import { AlertCircle } from "lucide-react"
import styles from "./styles.module.css"

export function InvalidIcon() {
    return (
        <div className={styles.circle} aria-hidden="true">
            <AlertCircle/>
        </div>
    )
}