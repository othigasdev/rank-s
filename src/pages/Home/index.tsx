import { Plus } from "lucide-react";
import { Button } from "../../components/Button";
import { Logo } from "../../components/Logo";
import { Header } from "../../components/Header";
import { ThemeToggle } from "../../components/ThemeToggle";
import styles from "./styles.module.css"
import { MyLists } from "../../components/MyLists";
import { Template } from "../../components/Template";
import { buildTemplates } from "../../state/templates";
import { mockLists } from "../../mocks/manwhaListMock";
import { loadLibrary, saveLibrary } from "../../state/storage";
import { useEffect, useReducer } from "react";
import { createList } from "../../state/defaults";
import { listReducer } from "../../state/listReducer";
import { toast } from "sonner";

const templates = buildTemplates()
const mockItems = mockLists.flatMap((list) => Object.values(list.items))

export function Home() {
    const [library, dispatch] = useReducer(listReducer, null, loadLibrary)

    function handleCreateTierlist(){
        dispatch({ type: "CREATE_LIST", payload: { list: createList() } })
        toast.success("TierList criada com sucesso!")
    }

    function handleDeleteList(id: string) {
        dispatch({ type: "DELETE_LIST", payload: { id } })
        toast.success("TierList excluída com sucesso!")
    }

    function handleRenameList(id: string, title: string) {
        dispatch({ type: "RENAME_LIST", payload: { id, title, now: Date.now() } })
        toast.success("TierList renomeada com sucesso!")
    }

    function handleDuplicateList(id: string) {
        dispatch({ type: "DUPLICATE_LIST", payload: { id, newId: crypto.randomUUID(), now: Date.now() } })
        toast.success("TierList duplicada com sucesso!")
    }

    useEffect(() => {
        saveLibrary(library)
    }, [library])

    return (<>
        <Header
            left={<Logo />}
            right={<>
                <ThemeToggle />
                <Button onClick={handleCreateTierlist} color="primary" icon={<Plus />} text="Nova lista" />
            </>}
        />
        <main className={styles.container}>
            <section className={styles.section}>
                <h1 className={styles.titulo}>Minhas tier lists</h1>
                <p className={styles.subtitulo}>Suas listas ficam salvas neste navegador. Abra uma para continuar ranqueando.</p>
                <MyLists 
                    library={library} 
                    onDelete={handleDeleteList} 
                    onCreate={handleCreateTierlist} 
                    onRename={handleRenameList}
                    onDuplicate={handleDuplicateList}
                />
            </section>
            <section className={styles.section}>
                <h2 className={styles.titulo2}>Começar de um modelo</h2>
                <p className={styles.subtitulo}>Cada modelo já traz 30 manhwas em Sem classificação.</p>
                <div className={styles.modelos}>
                    {templates.map((template, index) => (
                        <Template
                            key={template.id}
                            template={template}
                            covers={mockItems.slice(index * 5, index * 5 + 5)}
                            onClick={() => console.log(template.id)}
                        />
                    ))}
                </div>
            </section>
        </main>
    </>)
}
