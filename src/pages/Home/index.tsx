import { Plus } from "lucide-react";
import { Button } from "../../components/Button";
import { Logo } from "../../components/Logo";
import { Header } from "../../components/Header";
import { ThemeToggle } from "../../components/ThemeToggle";
import styles from  "./styles.module.css"
import { MyLists } from "../../components/MyLists";

export function Home() {

    return (<>
        <Header
            left={<Logo />}
            right={<>
                <ThemeToggle />
                <Button className={styles['new-list-button']} color="primary" icon={<Plus />} text="Nova lista" />
            </>}
        />
        <main className={styles.container}>
            <h1 className={styles.titulo}>Minhas tier lists</h1>
            <p className={styles.subtitulo}>Suas listas ficam salvas neste navegador. Abra uma para continuar ranqueando.</p>
            <MyLists />
        </main>

    </>)
}