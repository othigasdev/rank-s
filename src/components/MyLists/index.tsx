import { NewListCard } from "../NewListCard"
import { ListCards } from "../ListCards"
import styles from "./styles.module.css"
import { FirstTierList } from "../FirstTierList"
import { Button } from "../Button"
import type { Library } from "../../types"

type MyListsProps = {
    onCreate: () => void,
    onDelete: () => void,
    library: Library
}

export function MyLists({onCreate, library, onDelete}:MyListsProps){

    if (library.order.length === 0){
        return <FirstTierList onCreate={onCreate}/>
    }

    return (
        <div className={styles.grade}>
            <NewListCard onCreate={onCreate} />
            {library.order.map((id) => (
                <ListCards key={id} list={library.lists[id]} />
            ))}
            <Button onClick={onDelete} text="Mock"/>
        </div>
    )
    
}