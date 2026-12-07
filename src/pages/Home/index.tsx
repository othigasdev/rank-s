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

const templates = buildTemplates()
const mockItems = mockLists.flatMap((list) => Object.values(list.items))

export function Home() {
    return (<>
        <Header
            left={<Logo />}
            right={<>
                <ThemeToggle />
                <Button color="primary" icon={<Plus />} text="Nova lista" />
            </>}
        />
        <main className={styles.container}>
            <section className={styles.section}>
                <h1 className={styles.titulo}>Minhas tier lists</h1>
                <p className={styles.subtitulo}>Suas listas ficam salvas neste navegador. Abra uma para continuar ranqueando.</p>
                <MyLists />
            </section>
            <section className={styles.section}>
                <h2 className={styles.titulo2}>Começar de um modelo</h2>
                <p className={styles.subtitulo}>Cada modelo já traz 30 manhwas em Sem classificação. Você só ranqueia.</p>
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
