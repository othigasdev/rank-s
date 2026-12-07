import { useEffect, useState } from "react"
import { loadLibrary, saveLibrary, STORAGE_KEY } from "../../state/storage"
import { mockLists } from "../../mocks/manwhaListMock"
import { NewListCard } from "../NewListCard"
import { ListCards } from "../ListCards"
import styles from "./styles.module.css"
import { FirstTierList } from "../FirstTierList"
import { Button } from "../Button"


export function MyLists(){
    const [library, setLibrary] = useState(loadLibrary)

    function limparTudo() {
        localStorage.removeItem(STORAGE_KEY)
        setLibrary({ order: [], lists: {} })
    }
    useEffect(() => {
        if (localStorage.getItem(STORAGE_KEY) !== null) return

        const mock = {
            order: mockLists.map((list) => list.id),
            lists: Object.fromEntries(mockLists.map((list) => [list.id, list])),
        }
        saveLibrary(mock)
        setLibrary(mock)
    }, [])



    if (library.order.length === 0){
        return <FirstTierList/>
        
    }

    return (
        <div className={styles.grade}>
            <NewListCard onCreate={() => console.log("criar lista")} />
            {library.order.map((id) => (
                <ListCards key={id} list={library.lists[id]} />
            ))}
            <Button onClick={()=>{limparTudo()}} text="Mock"/>
        </div>
    )
    
}