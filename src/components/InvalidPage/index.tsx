import styles from "./styles.module.css"
import { MissingTier } from "../MissingTier"
import { InvalidIcon } from "../InvalidIcon"

type InvalidPageProps = {
    variant: "not-found" | "invalid-link"
    title: string,
    subtitle: string,
    button: React.ReactNode
}

export function InvalidPage({variant, title, subtitle, button}: InvalidPageProps){
    return(
        <div className={styles.container}>
            {variant === "not-found" ? <MissingTier/> : <InvalidIcon/>}
            <h1>{title}</h1>
            <p>{subtitle}</p>
            {button}
        </div>
    )
}