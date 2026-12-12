import { useEffect, useId, useRef } from "react"
import type { ReactNode } from "react"
import { createPortal } from "react-dom"
import styles from "./styles.module.css"

type ModalProps = {
    title: string
    onClose: () => void
    children: ReactNode
}

export function Modal({ title, onClose, children }: ModalProps) {
    const titleId = useId()
    const boxRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const focoAnterior = document.activeElement as HTMLElement | null
        boxRef.current?.focus()

        const overflowAnterior = document.body.style.overflow
        document.body.style.overflow = "hidden"

        return () => {
            document.body.style.overflow = overflowAnterior
            focoAnterior?.focus()
        }
    }, [])

     useEffect(() => {
        function handleEsc(event: KeyboardEvent) {
            if (event.key === "Escape") onClose()
        }
        document.addEventListener("keydown", handleEsc)
        return () => document.removeEventListener("keydown", handleEsc)
    }, [onClose])

     function handleOverlayClick(event: React.MouseEvent<HTMLDivElement>) {
        if (event.target === event.currentTarget) onClose()
    }

    return createPortal(
        <div className={styles.overlay} onClick={handleOverlayClick}>
            <div
                ref={boxRef}
                className={styles.box}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                tabIndex={-1}
            >
                <h2 id={titleId} className={styles.titulo}>{title}</h2>
                {children}
            </div>
        </div>,
        document.body,
    )
}
