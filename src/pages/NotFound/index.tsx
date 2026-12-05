import { Home } from "lucide-react";
import { InvalidPage } from "../../components/InvalidPage";
import { Header } from "../../components/Header";
import { Logo } from "../../components/Logo";
import { ThemeToggle } from "../../components/ThemeToggle";
import { ButtonLink } from "../../components/ButtonLink";

export function NotFound(){
    return (<>
        <Header
            left={<Logo />}
            right={<ThemeToggle />}
        />
        <InvalidPage 
            variant="not-found" 
            title="Essa página não está em nenhuma faixa"
            subtitle="O link pode estar errado, ou a lista foi apagada deste navegador."
            button={<ButtonLink to="/" icon={<Home/>} text="Voltar para minhas listas" />}
        />
    </>
    )
}