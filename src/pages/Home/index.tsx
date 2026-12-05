import { Plus } from "lucide-react";
import { Button } from "../../components/Button";
import { Logo } from "../../components/Logo";
import { Header } from "../../components/Header";
import { ThemeToggle } from "../../components/ThemeToggle";
import styles from  "./styles.module.css"

export function Home() {
    return (<>
        <Header
            left={<Logo />}
            right={<>
                <ThemeToggle />
                <Button className={styles['new-list-button']} color="primary" icon={<Plus />} text="Nova lista" />
            </>}
        />
        <div className={styles.container}>
                <h1>Conteudo</h1>
        </div>

    </>)
}