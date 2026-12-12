import { Toaster } from "sonner"
import { Check, CircleAlert, LoaderCircle } from "lucide-react"
import styles from "./styles.module.css"

export function AppToaster() {
    return (
        <Toaster
            position="bottom-center"
            icons={{
                success: <Check size={18} />,
                error: <CircleAlert size={18} />,
                loading: <LoaderCircle size={18} className="girando" />,
            }}
            toastOptions={{
                unstyled: true,
                classNames: {
                    toast: styles.toast,
                    icon: styles.icone,
                    title: styles.titulo,
                    success: styles.sucesso,
                    error: styles.erro,
                },
            }}
        />
    )
}