import styles from "./styles.module.css"

type ButtonProps = {
    color?: "primary" | "secundary" | "transparent",
    icon?: React.ReactNode,
    text?: string
} & React.ComponentProps<"button">

export function Button({icon, color="primary", text, className,...props}:ButtonProps){
    return (
        <>
            <button type="button" className={`${styles.button} ${styles[color]} ${className ?? ''}`} {...props}>
                {icon}
                {text}
            </button>
        </>
    )
}