import { Trash2 } from "lucide-react"
import { Button } from "../Button"
import { Modal } from "../Modal"
import styles from "./styles.module.css"
import type { TierList } from "../../types"

type DeleteModalProps = {
    list: TierList
    onDelete: (id: string) => void
    onClose: () => void
}

export function DeleteModal({ list, onClose, onDelete }: DeleteModalProps) {
    return (
        <Modal title={`Apagar "${list.title}"?`} onClose={onClose}>
            <p className={styles.texto}>
                A tier list será excluída deste navegador. Não é possível desfazer.
            </p>
            <div className={styles.buttons}>
                <Button onClick={onClose} color="secundary" text="Cancelar" />
                <Button
                    onClick={() => onDelete(list.id)}
                    className={styles.excluir}
                    icon={<Trash2 />}
                    text="Excluir tier list"
                />
            </div>
        </Modal>
    )
}
