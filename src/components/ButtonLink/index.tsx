import type { ComponentProps } from "react"
import { Link } from "react-router"
import styles from "./styles.module.css"

type ButtonLinkProps = {
    color?: "primary" | "secundary" | "transparent",
    icon?: React.ReactNode,
    text?: string
} & ComponentProps<typeof Link>

export function ButtonLink({icon, color="primary", text, className,...props}:ButtonLinkProps){
    return (
        <>
            <Link className={`${styles.button} ${styles[color]} ${className ?? ''}`} {...props}>
                {icon}
                {text}
            </Link>
        </>
    )
}