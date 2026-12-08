import * as React from "react"

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */

// Aduela Contemporânea · Informação legal
// Documentos legais da Aduela Contemporânea, Lda. Por preencher.
// As ligações da app usam #legal, #termos, #condicoes-pagamento, #condicoes-planos,
// #privacidade e #cookies nesta mesma página.

type Doc = { key: string; titulo: string; versao: string; resumo: string; md: string }

const DOCS: Doc[] = []

const COR = {
    fundo: "#080a0d",
    texto: "#f2f3f6",
    suave: "#9aa3ad",
    tenue: "#7e8792",
    destaque: "#b9e7ff",
    risco: "1px solid #ffffff20",
    cartao: "#10141a",
}

function Markdown({ texto }: { texto: string }) {
    const blocos = texto.split("\n\n").map((b) => b.trim()).filter(Boolean)
    return (
        <>
            {blocos.map((b, i) => {
                if (b.startsWith("### "))
                    return (
                        <h3
                            key={i}
                            style={{
                                fontSize: 16,
                                lineHeight: 1.35,
                                fontWeight: 600,
                                margin: "28px 0 0",
                                color: COR.texto,
                            }}
                        >
                            {b.slice(4)}
                        </h3>
                    )
                if (b.startsWith("## "))
                    return (
                        <h2
                            key={i}
                            style={{
                                fontSize: 19,
                                lineHeight: 1.3,
                                fontWeight: 600,
                                margin: "40px 0 0",
                                color: COR.texto,
                                letterSpacing: "-0.01em",
                            }}
                        >
                            {b.slice(3)}
                        </h2>
                    )
                return (
                    <p
                        key={i}
                        style={{
                            fontSize: 15,
                            lineHeight: 1.65,
                            margin: "16px 0 0",
                            color: COR.suave,
                        }}
                    >
                        {b}
                    </p>
                )
            })}
        </>
    )
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function TVDeskLegal() {
    const [ativo, setActivo] = React.useState("legal")

    React.useEffect(() => {
        const ler = () => {
            const h = (window.location.hash || "").replace("#", "").trim()
            setActivo(DOCS.some((d) => d.key === h) ? h : "legal")
        }
        ler()
        window.addEventListener("hashchange", ler)
        return () => window.removeEventListener("hashchange", ler)
    }, [])

    React.useEffect(() => {
        if (typeof window !== "undefined") window.scrollTo({ top: 0 })
    }, [ativo])

    const doc = DOCS.find((d) => d.key === ativo)

    const ligacao: React.CSSProperties = {
        color: COR.destaque,
        textDecoration: "none",
    }

    return (
        <div
            style={{
                background: COR.fundo,
                color: COR.texto,
                fontFamily:
                    "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                minHeight: "100vh",
                width: "100%",
            }}
        >
            <div
                style={{
                    maxWidth: 760,
                    margin: "0 auto",
                    padding: "clamp(24px,5vw,56px) clamp(18px,5vw,32px) 80px",
                }}
            >
                <a
                    href="/"
                    style={{
                        ...ligacao,
                        fontSize: 13,
                        color: COR.tenue,
                        display: "inline-block",
                        marginBottom: 28,
                    }}
                >
                    ← Aduela
                </a>

                {ativo === "legal" || !doc ? (
                    <section id="p-legal">
                        <h1
                            style={{
                                fontSize: "clamp(28px,5vw,38px)",
                                lineHeight: 1.1,
                                fontWeight: 600,
                                letterSpacing: "-0.02em",
                                margin: 0,
                            }}
                        >
                            Informação legal
                        </h1>
                        <p style={{ fontSize: 12, color: COR.tenue, margin: "10px 0 0" }}>
                            Última atualização: 3 de novembro de 2026
                        </p>

                        <h2 style={{ fontSize: 19, fontWeight: 600, margin: "44px 0 0" }}>
                            Quem somos
                        </h2>
                        <p style={{ fontSize: 15, lineHeight: 1.65, color: COR.suave, margin: "16px 0 0" }}>
                            Aduela Contemporânea, Lda
                            <br />
                            NIPC / NIF: 519013360 · IVA: PT519013360
                            <br />
                            Sede: Rua Brunilde Júdice, Vivenda Costa, n.º 12, R/C Esquerdo, 1750-045 Lisboa
                            <br />
                            Contacto:{" "}
                            <a href="mailto:geral@aduelacontemporanea.pt" style={ligacao}>
                                geral@aduelacontemporanea.pt
                            </a>
                        </p>

                        <h2 style={{ fontSize: 19, fontWeight: 600, margin: "44px 0 0" }}>
                            Documentos
                        </h2>
                        <div style={{ display: "grid", gap: 12, marginTop: 18 }}>
                            {DOCS.filter((d) => d.key !== "legal").map((d) => (
                                <a
                                    key={d.key}
                                    href={"#" + d.key}
                                    style={{
                                        ...ligacao,
                                        display: "block",
                                        border: COR.risco,
                                        borderRadius: 14,
                                        padding: "16px 18px",
                                        background: COR.cartao,
                                        color: COR.texto,
                                    }}
                                >
                                    <span style={{ fontSize: 15, fontWeight: 600 }}>
                                        {d.titulo} · {d.versao.split(" · ")[0].replace("Versão ", "versão ")}
                                    </span>
                                    <span
                                        style={{
                                            display: "block",
                                            fontSize: 13,
                                            lineHeight: 1.5,
                                            color: COR.tenue,
                                            marginTop: 6,
                                        }}
                                    >
                                        {d.resumo}
                                    </span>
                                </a>
                            ))}
                        </div>

                        <h2 style={{ fontSize: 19, fontWeight: 600, margin: "44px 0 0" }}>
                            Reclamações e resolução de litígios
                        </h2>
                        <p style={{ fontSize: 15, lineHeight: 1.65, color: COR.suave, margin: "16px 0 0" }}>
                            Reclamações:{" "}
                            <a href="mailto:geral@aduelacontemporanea.pt" style={ligacao}>
                                geral@aduelacontemporanea.pt
                            </a>{" "}
                            (resposta em até 14 dias) ou{" "}
                            <a href="https://www.livroreclamacoes.pt" style={ligacao}>
                                Livro de Reclamações Eletrónico
                            </a>
                            .
                        </p>
                        <p style={{ fontSize: 15, lineHeight: 1.65, color: COR.suave, margin: "16px 0 0" }}>
                            Consumidores: Centro de Arbitragem de Conflitos de Consumo de Lisboa (
                            <a href="https://www.centroarbitragemlisboa.pt" style={ligacao}>
                                centroarbitragemlisboa.pt
                            </a>
                            ) e CNIACC (
                            <a href="https://www.cniacc.pt" style={ligacao}>
                                cniacc.pt
                            </a>
                            ). Mais informação em{" "}
                            <a href="https://www.consumidor.gov.pt" style={ligacao}>
                                consumidor.gov.pt
                            </a>
                            .
                        </p>
                    </section>
                ) : (
                    <section id={"p-" + doc.key}>
                        <h1
                            style={{
                                fontSize: "clamp(28px,5vw,38px)",
                                lineHeight: 1.1,
                                fontWeight: 600,
                                letterSpacing: "-0.02em",
                                margin: 0,
                            }}
                        >
                            {doc.titulo}
                        </h1>
                        <p style={{ fontSize: 12, color: COR.tenue, margin: "10px 0 0" }}>
                            {doc.versao}
                        </p>
                        <p style={{ fontSize: 15, lineHeight: 1.65, color: COR.suave, margin: "14px 0 0" }}>
                            {doc.resumo}
                        </p>
                        <Markdown texto={doc.md} />
                        <p style={{ marginTop: 48, paddingTop: 24, borderTop: COR.risco }}>
                            <a href="#legal" style={{ ...ligacao, fontSize: 13 }}>
                                ← Todos os documentos
                            </a>
                        </p>
                    </section>
                )}
            </div>
        </div>
    )
}
