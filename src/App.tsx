import './styles/theme.css'
import './styles/global.css'
import { Router } from './routes/Router'
import { AppToaster } from './components/AppToaster'

export function App() {
    return (
        <>
            <Router />
            <AppToaster />
        </>
    )
}
