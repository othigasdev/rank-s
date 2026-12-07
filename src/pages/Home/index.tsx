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
import { loadLibrary, saveLibrary, STORAGE_KEY } from "../../state/storage";
import { useEffect, useState } from "react";
import { createList } from "../../state/defaults";

const templates = buildTemplates()
const mockItems = mockLists.flatMap((list) => Object.values(list.items))

export function Home() {
    const [library, setLibrary] = useState(loadLibrary)

    function handleCreateTierlist(){
        const newList = createList()
        const updatedLibrary = { order: [newList.id, ...library.order], lists: {...library.lists,  [newList.id]: newList }}
        setLibrary(updatedLibrary)
        saveLibrary(updatedLibrary)
    }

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
                <MyLists library={library} onDelete={limparTudo} onCreate={handleCreateTierlist} />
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
