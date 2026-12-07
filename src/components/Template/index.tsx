import type { Item, TierTemplate } from "../../types"
import styles from "./styles.module.css"

type TemplateProps = {
    template: TierTemplate
    covers: Item[]
    onClick?: () => void
}

export function Template({ template, covers, onClick }: TemplateProps) {
    return (
        <button type="button" className={styles["template-row"]} onClick={onClick}>
            <span className={styles.rotulo}>{template.label}</span>
            <span className={styles.label}>
                <span className={styles.info}>
                    <span className={styles.titulo}>{template.title}</span>
                    <span className={styles.descricao}>{template.description}</span>
                </span>
                <span className={styles.covers} aria-hidden="true">
                    {covers.slice(0, 5).map((item) => (
                        <img
                            key={item.id}
                            className={styles.capa}
                            src={item.cover ?? undefined}
                            alt=""
                            style={{ backgroundColor: item.color ?? undefined }}
                        />
                    ))}
                </span>
            </span>
        </button>
    )
}
