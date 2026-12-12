import { NewListCard } from "../NewListCard"
import { ListCards } from "../ListCards"
import styles from "./styles.module.css"
import { FirstTierList } from "../FirstTierList"
import type { Library } from "../../types"

type MyListsProps = {
    onCreate: () => void,
    onDelete: (id: string) => void,
    onDuplicate: (id: string) => void,
    onRename: (id: string, title: string) => void,
    library: Library
}

export function MyLists({onCreate, onDuplicate, onDelete, onRename, library}:MyListsProps){

    if (library.order.length === 0){
        return <FirstTierList onCreate={onCreate}/>
    }

    return (
        <div className={styles.grade}>
            <NewListCard onCreate={onCreate} />
            {library.order.map((id) => (
                <ListCards 
                    onRename={onRename} 
                    onDelete={onDelete} 
                    onDuplicate={onDuplicate} 
                    key={id} 
                    list={library.lists[id]} />
            ))}
        </div>
    )
    
}