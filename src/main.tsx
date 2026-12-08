import * as React from "react"
import { createRoot } from "react-dom/client"
import TVDeskSite from "./TVDeskSite"
import TVDeskLegal from "./TVDeskLegal"

// TVDesk · site
// Duas moradas: "/" mostra o site, "/legal" mostra os documentos legais.

function App() {
    const [legal, setLegal] = React.useState(
        typeof window !== "undefined" &&
            window.location.pathname.replace(/\/+$/, "") === "/legal"
    )
    React.useEffect(() => {
        const ler = () =>
            setLegal(window.location.pathname.replace(/\/+$/, "") === "/legal")
        window.addEventListener("popstate", ler)
        return () => window.removeEventListener("popstate", ler)
    }, [])
    React.useEffect(() => { document.title = legal ? "TVDesk · Informação legal" : "TVDesk · Motoristas TVDE e frotas de confiança" }, [legal])
    return legal ? <TVDeskLegal /> : <TVDeskSite />
}

createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
)
