import { useEffect, useRef, useState } from "react"
import type { TierList } from "../../types"
import { timeAgo } from "../../utils/formatDate"
import { MiniTierList } from "../MiniTierList"
import styles from "./styles.module.css"
import { Button } from "../Button"
import { DropDownMenu } from "../DropDownMenu"
import { Copy, Pencil, Trash } from "lucide-react"
import { MenuSeparator } from "../MenuSeparetor"

type ListCardsProps ={
    list: TierList
    onDelete: (id: string) => void
}

export function ListCards({list, onDelete}: ListCardsProps){
    const [openMenu, setOpenMenu] = useState(false)

    function handleOpenMenu(){
        setOpenMenu(!openMenu)
    }

    const menuRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!openMenu) return

        function handleClickFora(event: MouseEvent) {
            if (!menuRef.current?.contains(event.target as Node)) {
                setOpenMenu(false)
            }
        }
        function handleEsc(event: KeyboardEvent) {
            if (event.key === "Escape") setOpenMenu(false)
        }

        document.addEventListener("mousedown", handleClickFora)
        document.addEventListener("keydown", handleEsc)

        return () => {
            document.removeEventListener("mousedown", handleClickFora)
            document.removeEventListener("keydown", handleEsc)
        }
    }, [openMenu])

    return (
        <div key={list.id} className={styles.card}>
            <div className={styles.miniTierList}>
                <MiniTierList list={list} />
            </div>
            <div className={styles.label}>
                <div className={styles.info}>
                    <h3 className={styles.titulo}>{list.title}</h3>
                    <p className={styles.meta}>
                        {Object.keys(list.items).length} {Object.keys(list.items).length === 1 ? 'manhwa' : 'manhwas'}, editada {timeAgo(list.updatedAt)}
                    </p>
                </div>
                <div className={styles.actions} ref={menuRef}>
                    <button className={styles.trigger} onClick={handleOpenMenu}>...</button>
                    {openMenu && (
                        <DropDownMenu>
                            <Button className={styles.item} icon={<Pencil/>} text="Renomear" color="transparent" />
                            <Button className={styles.item} icon={<Copy />} text="Duplicar" color="transparent" />
                            <MenuSeparator/>
                            <Button onClick={()=> onDelete(list.id)} className={`${styles.item} ${styles.danger}`} icon={<Trash/>} text="Excluir" color="transparent" />
                        </DropDownMenu>
                    )}
                </div>
            </div>
        </div>
    )
}