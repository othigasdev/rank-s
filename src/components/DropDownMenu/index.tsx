import styles from "./styles.module.css"

type DropDownMenuProps = {
    children: React.ReactNode
}

export function DropDownMenu({children}: DropDownMenuProps){
    return(
        <div className={styles.menu}>
            {children}
        </div> 
    )
}