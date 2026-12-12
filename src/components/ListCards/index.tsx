import { useEffect, useRef, useState } from "react"
import type { TierList } from "../../types"
import { timeAgo } from "../../utils/formatDate"
import { MiniTierList } from "../MiniTierList"
import styles from "./styles.module.css"
import { Button } from "../Button"
import { DropDownMenu } from "../DropDownMenu"
import { Copy, Pencil, Trash } from "lucide-react"
import { MenuSeparator } from "../MenuSeparetor"
import { DeleteModal } from "../DeleteModal"

type ListCardsProps ={
    list: TierList
    onDelete: (id: string) => void
    onDuplicate: (id: string) => void
    onRename: (id: string, title: string) => void,
}

export function ListCards({list, onDelete, onRename, onDuplicate}: ListCardsProps){
    const [openMenu, setOpenMenu] = useState(false)
    const [opeModal, setOpenModal] = useState(false)
    const [editing, setEditing] = useState(false)
    const [newTitle, setNewTitle] = useState("")

    function handleOpenMenu(){
        setOpenMenu(!openMenu)
    }

    function handleDeleteModal(){
        setOpenMenu(false)
        setOpenModal(true)
    }

    function handleCloseModal(){
        setOpenModal(false)
    }

    const menuRef = useRef<HTMLDivElement>(null)

    const cancelRename = useRef(false)

    function startRename() {
        setNewTitle(list.title)
        setEditing(true)
        setOpenMenu(false)
    }

    function finishRename() {
        if (cancelRename.current) {
            cancelRename.current = false
            setEditing(false)
            return
        }
        if (newTitle !== list.title) {
            onRename(list.id, newTitle)
        }
        setEditing(false)
    }

    function handleRenameKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
        if (event.key === "Enter") {
            event.currentTarget.blur()
        }
        if (event.key === "Escape") {
            cancelRename.current = true
            event.currentTarget.blur()
        }
    }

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

    return (<>
        <div key={list.id} className={styles.card}>
            <div className={styles.miniTierList}>
                <MiniTierList list={list} />
            </div>
            <div className={styles.label}>
                <div className={styles.info}>
                    {editing ? (
                        <input
                            className={styles.tituloInput}
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            onKeyDown={handleRenameKeyDown}
                            onBlur={finishRename}
                            onFocus={(e) => e.currentTarget.select()}
                            autoFocus
                            maxLength={60}
                            aria-label="Nome da lista"
                        />
                    ) : (
                        <h3 className={styles.titulo}>{list.title}</h3>
                    )}
                    <p className={styles.meta}>
                        {Object.keys(list.items).length} {Object.keys(list.items).length === 1 ? 'manhwa' : 'manhwas'}, editada {timeAgo(list.updatedAt)}
                    </p>
                </div>
                <div className={styles.actions} ref={menuRef}>
                    <button className={styles.trigger} onClick={handleOpenMenu}>...</button>
                    {openMenu && (
                        <DropDownMenu>
                            <Button onClick={startRename} className={styles.item} icon={<Pencil/>} text="Renomear" color="transparent" />
                            <Button onClick={()=> onDuplicate(list.id)} className={styles.item} icon={<Copy />} text="Duplicar" color="transparent" />
                            <MenuSeparator/>
                            <Button onClick={handleDeleteModal} className={`${styles.item} ${styles.danger}`} icon={<Trash/>} text="Excluir" color="transparent" />
                        </DropDownMenu>
                    )}
                </div>
            </div>
        </div>
        {opeModal && (
            <DeleteModal onClose={handleCloseModal} onDelete={onDelete} list={list}/>
        )}
    </>)
}