import { Moon, Plus, Sun } from "lucide-react";
import { Button } from "../../components/Button";
import { Logo } from "../../components/Logo";
import { Header } from "../../components/Header";

import styles from  "./styles.module.css"
import { useEffect, useState } from "react";

type AvailableThemes = "dark" | "light"

export function Home(){
    const [theme, setTheme] = useState<AvailableThemes>(() => {
        const storageTheme = localStorage.getItem("theme") as AvailableThemes || "dark"
        return storageTheme
    })

    const nextThemeIcon = {
        dark: <Sun />,
        light: <Moon />
     }

    function handleThemeChange(){
        setTheme(prevTheme => {
            const nextTheme = prevTheme === "dark" ? "light" : "dark"
            return nextTheme
        })
    }
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme)
        localStorage.setItem("theme", theme)
    }, [theme])

    return(
        <>
            <Header
                left={<>
                    <Logo />
                </>}
                right={<>
                <Button onClick={handleThemeChange} className={styles['theme-button']} color="transparent" icon={nextThemeIcon[theme]} aria-label={theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'} title={theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'}/>
                <Button className={styles['new-list-button']} color="primary" icon={<Plus/>} text="Nova lista" aria-label="Criar nova lista" title="Criar nova lista"/>
                </>}
            />


        </>
    )
}