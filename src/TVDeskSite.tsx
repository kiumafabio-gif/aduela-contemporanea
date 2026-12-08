import * as React from "react"

// TVDesk · página inicial
// Trazido do projeto Framer. Tirados apenas os pedaços próprios do Framer
// (addPropertyControls / ControlType e o encaminhamento para a página legal,
// que agora é feito em main.tsx).

const editorialFont = "system-ui"

export default function TVDeskSite() {
    const ref = React.useRef<HTMLDivElement>(null)
    const [p, set] = React.useState(0)
    const [verticalCards, setVerticalCards] = React.useState(typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches)
    const [language, setLanguage] = React.useState<"pt" | "en">(() =>
        typeof window !== "undefined" &&
        localStorage.getItem("aduela-language") === "en"
            ? "en"
            : "pt"
    )
    const isEnglish = language === "en"
    const t = (pt: string, en: string) => (isEnglish ? en : pt)
    const changeLanguage = (next: "pt" | "en") => {
        setLanguage(next)
        if (typeof window !== "undefined") {
            localStorage.setItem("aduela-language", next)
        }
    }
    React.useEffect(() => {
        const update = () => {
            const e = ref.current
            if (e)
                set(
                    Math.max(
                        0,
                        Math.min(
                            1,
                            -e.getBoundingClientRect().top /
                                Math.max(1, e.offsetHeight - innerHeight)
                        )
                    )
                )
        }
        update()
        window.addEventListener("scroll", update, { passive: true })
        window.addEventListener("resize", update)
        return () => {
            window.removeEventListener("scroll", update)
            window.removeEventListener("resize", update)
        }
    }, [])
    const ease = (v: number) => {
        const x = Math.max(0, Math.min(1, v))
        return x * x * (3 - 2 * x)
    }
    const reveal = ease((p - 0.12) / 0.29),
        enter = ease((p - 0.39) / 0.25),
        merge = ease((p - 0.72) / 0.24)
    const categories = isEnglish
        ? ["Products", "Plans", "Partners", "More"]
        : ["Produtos", "Planos", "Parceiros", "Mais"]
    const navCategoryIndices = [0, 1, 2, 3] as const
    const menus: Record<number, [string, string][]> = isEnglish
        ? {
              0: [
                  ["TVDesk", "#produtos"],
                  ["TVDesk App", "#app"],
                  ["Market", "#servicos"],
                  ["TVDesk Seal Contracts", "#contratos"],
              ],
              1: [
                  ["Base plan", "#planos"],
                  ["Grow TVDesk plan", "#planos"],
                  ["Premium plan", "#planos"],
                  ["Pay as you go", "#planos"],
              ],
              2: [
                  ["TVDesk Partners", "#parceiros"],
                  ["Become a partner", "#seja-parceiro"],
                  ["Accounting", "#parceiros"],
                  ["Law", "#parceiros"],
                  ["Auto Repair Shop", "#parceiros"],
              ],
              3: [
                  ["Industry news", "#noticias"],
                  ["FAQ", "#faq"],
                  ["Contact", "#contactos"],
                  ["Legal information", "/legal#legal"],
              ],
          }
        : {
              0: [
                  ["TVDesk", "#produtos"],
                  ["App TVDesk", "#app"],
                  ["Market", "#servicos"],
                  ["Contratos Selo TVDesk", "#contratos"],
              ],
              1: [
                  ["Plano Base", "#planos"],
                  ["Plano Grow TVDesk", "#planos"],
                  ["Plano Premium", "#planos"],
                  ["Sem plano", "#planos"],
              ],
              2: [
                  ["Partners TVDesk", "#parceiros"],
                  ["Seja parceiro", "#seja-parceiro"],
                  ["Contabilidade", "#parceiros"],
                  ["Advocacia", "#parceiros"],
                  ["Oficina Mecânica", "#parceiros"],
              ],
              3: [
                  ["Notícias do setor", "#noticias"],
                  ["FAQ", "#faq"],
                  ["Contactos", "#contactos"],
                  ["Informação legal", "/legal#legal"],
              ],
          }
    const menuId = React.useId(),
        navRef = React.useRef<HTMLElement>(null)
    const light = (x: number) => {
        const el = navRef.current
        if (!el) return
        const b = el.getBoundingClientRect()
        el.style.setProperty(
            "--light-x",
            Math.max(
                0,
                Math.min(100, ((x - b.left) / Math.max(1, b.width)) * 100)
            ) + "%"
        )
    }
    const [open, setOpen] = React.useState(false),
        [hover, setHover] = React.useState(-1),
        [active, choose] = React.useState(-1)
    const go = (index: number) => {
        const el = ref.current
        if (!el) return
        choose(index)
        setOpen(false)
        const top = window.scrollY + el.getBoundingClientRect().top
        window.scrollTo({
            top:
                top +
                (index < 0 ? 0 : 0.68) *
                    Math.max(0, el.offsetHeight - innerHeight),
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth",
        })
    }
    const item = {
        background: "transparent",
        border: 0,
        color: "#f2f3f6",
        font: "inherit",
        cursor: "pointer",
        padding: "8px clamp(4px,1.4vw,18px)",
    }
    const glass =
        "linear-gradient(125deg,#071b2b 0%,#0e3452 24%,#654412 48%,#CF9338 67%,#6C4811 82%,#061a29 100%)"
    return (
        <>
            <div
                ref={ref}
                style={{
                    height: "460vh",
                    width: "100%",
                    background: "rgba(0,0,0,.38)",
                    color: "#eaf7ff",
                    fontFamily: "system-ui",
                }}
            >
                <div
                    style={{
                        position: "sticky",
                        top: 0,
                        height: "100vh",
                        display: "grid",
                        placeItems: "center",
                        padding: "58px clamp(10px,3vw,48px) 52px",
                        boxSizing: "border-box",
                    }}
                >
                    <nav
                        className="aduela-top-navigation"
                        ref={navRef}
                        onPointerMove={(e) => light(e.clientX)}
                        aria-label="Navegação principal"
                        onPointerLeave={() => {
                            setOpen(false)
                            setHover(-1)
                        }}
                        onFocus={(e) => {
                            const b = (
                                e.target as HTMLElement
                            ).getBoundingClientRect()
                            light(b.left + b.width / 2)
                        }}
                        onBlur={(e) => {
                            if (
                                !e.currentTarget.contains(
                                    e.relatedTarget as Node
                                )
                            )
                                setOpen(false)
                        }}
                        onKeyDown={(e) => {
                            if (e.key === "Escape") {
                                setOpen(false)
                                setHover(-1)
                            }
                        }}
                        style={{
                            position: "absolute",
                            zIndex: 4,
                            inset: "0 0 auto",
                            minHeight: 48,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "clamp(1px,2vw,32px)",
                            isolation: "isolate",
                            fontSize: "clamp(10px,2.2vw,13px)",
                        }}
                    >
                        <div
                            aria-hidden
                            style={{
                                position: "absolute",
                                zIndex: -1,
                                inset: "0 0 auto",
                                height: open ? 260 : 48,
                                background:
                                    "radial-gradient(ellipse 220px 175px at var(--light-x,50%) 8px, rgba(175,218,255," +
                                    (open ? 0.36 : 0.12) +
                                    ") 0%, rgba(104,149,190,.18) 32%, transparent 76%), linear-gradient(180deg,#111418,#060709)",
                                borderBottom: "1px solid #a8b1bc55",
                                boxShadow:
                                    "inset 0 1px #ffffff24,0 12px 26px #0008",
                                transition:
                                    "height .34s cubic-bezier(.22,.61,.36,1)",
                                pointerEvents: "none",
                            }}
                        />
                        <button
                            type="button"
                            aria-label="TVDesk — início"
                            onClick={() => go(-1)}
                            style={{
                                ...item,
                                position: "absolute",
                                left: "clamp(8px,3vw,42px)",
                                top: "50%",
                                transform: "translateY(-50%)",
                                display: "grid",
                                placeItems: "center",
                            }}
                        >
                            <svg
                                aria-hidden
                                viewBox="0 0 300 123"
                                width="64"
                                height="26"
                                style={{ display: "block", maxWidth: "12vw" }}
                            >
                                <path
                                    transform="translate(12 5) scale(.7504 1.12)"
                                    d="M7 82h31q6 0 9-6l4-8q2-4 4 2l6 19q2 5 4-1l7-24q2-7 4 0l8 31q2 9 5-1l9-39q2-8 4 1l10 45q2 10 5-2l8-30q2-6 4 1l4 12h17l24-59q2-5 4 0l24 59h11q6 0 9-7l7-16q2-5 4 1l9 30q2 7 5-1l7-19q2-6 4 0l5 12h14q5 0 8-6l4-8q2-4 4 2l6 15q2 5 5-3l5-10q2-4 5 1l5 9h44"
                                    fill="none"
                                    stroke="#e8f3fa"
                                    strokeWidth="1.25"
                                    vectorEffect="non-scaling-stroke"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>
                        <div className="tv-top-links">
                            {navCategoryIndices.map((i) => (
                                <button
                                    type="button"
                                    key={categories[i]}
                                    aria-expanded={open && hover === i}
                                    aria-controls={menuId + "-" + i}
                                    onPointerEnter={() => {
                                        setHover(i)
                                        setOpen(true)
                                    }}
                                    onFocus={() => {
                                        setHover(i)
                                        setOpen(true)
                                    }}
                                    onClick={() => {
                                        setHover(i)
                                        setOpen(true)
                                    }}
                                    style={{
                                        ...item,
                                        color:
                                            open && hover === i
                                                ? "#b9e7ff"
                                                : "#f2f3f6",
                                    }}
                                >
                                    {categories[i]}
                                </button>
                            ))}

                            <a
                                className="tv-app-link"
                                href="#app"
                                onClick={() => {
                                    setOpen(false)
                                    setHover(-1)
                                }}
                            >
                                {t("Baixar APP", "Download app")}
                            </a>
                        </div>
                        <style>{`
 .aduela-top-navigation { container-type: inline-size; }
 .tv-top-links { display:flex; align-items:center; justify-content:center; gap:clamp(2px,1.3vw,18px); white-space:nowrap; }
 .tv-app-link { text-decoration:none; line-height:1.25; padding:7px 10px; border-radius:999px; }

 .tv-app-link { color:#0c171b; background:#F7EFE4; font-weight:650; }

 .tv-app-link:hover,.tv-app-link:focus-visible { background:#F2E0C5; }
 @container (max-width: 700px) { .tv-top-links { margin-left:50px; gap:1px; } .tv-top-links > button,.tv-app-link { padding-inline:5px !important; } }
 .aduela-language { position:absolute; right:clamp(8px,3vw,42px); top:0; height:48px; display:flex; align-items:center; gap:10px; font:inherit; font-size:12px; white-space:nowrap; }
 @container (max-width: 700px) { .aduela-language { top:48px; height:28px; gap:8px; font-size:10px; } }
 `}</style>
                        <div
                            className="aduela-language"
                            role="group"
                            aria-label="Idioma"
                        >
                            <button
                                type="button"
                                aria-pressed={!isEnglish}
                                onClick={() => changeLanguage("pt")}
                                style={{
                                    background: "none",
                                    border: 0,
                                    color: isEnglish ? "#a7b1bd" : "#f2f3f6",
                                    cursor: "pointer",
                                    font: "inherit",
                                    padding: 0,
                                }}
                            >
                                Português
                            </button>

                            <span aria-hidden="true">|</span>

                            <button
                                type="button"
                                aria-pressed={isEnglish}
                                onClick={() => changeLanguage("en")}
                                style={{
                                    background: "none",
                                    border: 0,
                                    color: isEnglish ? "#f2f3f6" : "#a7b1bd",
                                    cursor: "pointer",
                                    font: "inherit",
                                    padding: 0,
                                }}
                            >
                                English
                            </button>
                        </div>
                        <div
                            {...(!open ? { inert: "" } : {})}
                            aria-hidden={!open}
                            style={{
                                position: "absolute",
                                top: "100%",
                                left: 0,
                                right: 0,
                                overflow: "hidden",
                                maxHeight: open ? 212 : 0,
                                opacity: open ? 1 : 0,
                                transition:
                                    "max-height .34s cubic-bezier(.22,.61,.36,1), opacity .25s",
                            }}
                        >
                            <div
                                style={{
                                    width: "min(100% - 32px, 760px)",
                                    margin: "auto",
                                    padding: "24px 0 28px",
                                    textAlign: "center",
                                }}
                            >
                                <div
                                    style={{
                                        fontSize: 11,
                                        letterSpacing: 2,
                                        color: "#a7b1bd",
                                        marginBottom: 12,
                                    }}
                                >
                                    {hover >= 0
                                        ? categories[hover]
                                        : "EXPLORAR"}
                                </div>
                                <div
                                    style={{
                                        display: "flex",
                                        flexWrap: "wrap",
                                        justifyContent: "center",
                                        gap: "8px clamp(12px,4vw,40px)",
                                    }}
                                >
                                    {navCategoryIndices.map((i) => (
                                        <div
                                            key={categories[i]}
                                            id={menuId + "-" + i}
                                            aria-label={categories[i]}
                                            hidden={hover !== i}
                                            style={{ width: "100%" }}
                                        >
                                            {hover === i && (
                                                <ul
                                                    style={{
                                                        listStyle: "none",
                                                        margin: 0,
                                                        padding: 0,
                                                        display: "flex",
                                                        flexWrap: "wrap",
                                                        justifyContent:
                                                            "center",
                                                        gap: "8px 24px",
                                                    }}
                                                >
                                                    {menus[i].map(
                                                        ([label, href]) => (
                                                            <li
                                                                key={label}
                                                                style={{
                                                                    padding:
                                                                        "8px 12px",
                                                                    fontSize:
                                                                        "clamp(13px,2.4vw,20px)",
                                                                    fontWeight: 600,
                                                                    color: "#f2f3f6",
                                                                }}
                                                            >
                                                                <a
                                                                    href={href}
                                                                    style={{
                                                                        color: "inherit",
                                                                        textDecoration:
                                                                            "none",
                                                                    }}
                                                                    onClick={() => {
                                                                        setOpen(
                                                                            false
                                                                        )
                                                                        setHover(
                                                                            -1
                                                                        )
                                                                    }}
                                                                >
                                                                    {label}
                                                                </a>
                                                            </li>
                                                        )
                                                    )}
                                                </ul>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </nav>
                    <div
                        style={{
                            width: "100%",
                            height: "93%",
                            position: "relative",
                            overflow: "hidden",
                            borderRadius: 32,
                            border: "1px solid #b7d8e180",
                            background:
                                "radial-gradient(ellipse at 44% 42%,#466b80,#1d3d50 55%,#101e2a)",
                        }}
                    >
                        <div
                            aria-hidden
                            data-tvdesk-poster-glass="true"
                            style={{
                                position: "absolute",
                                inset: 0,
                                pointerEvents: "none",
                                opacity: reveal * (1 - enter),
                                background:
                                    "radial-gradient(ellipse at 8% 0%,rgba(29,83,145,.45),transparent 44%),linear-gradient(153deg,transparent 49%,rgba(2,102,76,.24) 55%,rgba(4,160,113,.36) 57%,transparent 63%),linear-gradient(115deg,rgba(0,2,5,.92),rgba(0,4,6,.98) 62%,rgba(0,8,14,.94))",
                                boxShadow:
                                    "inset 0 1px 4px #4986b58c, inset 0 -1px 4px #08674b96",
                            }}
                        />
                        <div
                            aria-hidden
                            style={{
                                position: "absolute",
                                inset: "-30% -35% -30% 65%",
                                borderRadius: "50%",
                                background: "#e7eef2",
                                opacity: (1 - reveal) * (1 - enter),
                            }}
                        />
                        <div
                            aria-hidden
                            style={{
                                position: "absolute",
                                inset: "-30% -35% -30% 65%",
                                borderRadius: "50%",
                                background:
                                    "radial-gradient(ellipse at 23% 36%,rgba(5,95,70,.30),transparent 52%),linear-gradient(155deg,rgba(6,19,18,.74),rgba(0,3,6,.90) 68%,rgba(5,23,42,.76))",
                                border: "1px solid #49887755",
                                opacity: reveal * (1 - enter),
                            }}
                        />
                        <div
                            style={{
                                position: "absolute",
                                top: "7%",
                                left: "5%",
                                fontSize: "clamp(14px,2vw,25px)",
                            }}
                        >
                            TVDesk/
                        </div>
                        <div
                            style={{
                                position: "absolute",
                                top: "7%",
                                right: "5%",
                                color:
                                    enter > 0.5 || reveal > 0.5
                                        ? "#eaf7ff"
                                        : "#234458",
                                fontSize: "clamp(14px,2vw,25px)",
                            }}
                        >
                            /Portugal
                        </div>
                        {Array.from({ length: 15 }, (_, i) => {
                            const z = (i / 15 + p * 1.9) % 1
                            return (
                                <div
                                    key={i}
                                    aria-hidden
                                    style={{
                                        position: "absolute",
                                        top: 14 - z * 10 + "%",
                                        left: (i - 2) * 7 + z * 3 + "%",
                                        width: 9 + z * 7 + "%",
                                        height: 65 + z * 12 + "%",
                                        transform:
                                            "skewY(" + (-22 + z * 38) + "deg)",
                                        background:
                                            "repeating-linear-gradient(103deg,transparent 0 13%,#d5efff24 14% 16%,transparent 19% 29%)," +
                                            glass,
                                        backgroundPosition: p * 250 + "px 0",
                                        border: "1px solid #c0ecff9a",
                                        boxShadow:
                                            "inset -4px 0 #162b3a99,0 0 26px #6dbbe336",
                                        opacity:
                                            (1 - reveal) * (0.34 + z * 0.64),
                                    }}
                                />
                            )
                        })}
                        <div
                            style={{
                                position: "absolute",
                                inset: "32% 4% auto",
                                textAlign: "center",
                                fontFamily: "Gabriola, Georgia, serif",
                                fontSize: "clamp(34px,8vw,118px)",
                                lineHeight: 1.2,
                                textShadow: "0 0 24px #8cddff80",
                                opacity: reveal * (1 - enter),
                                transform:
                                    "translateY(" + (1 - reveal) * 32 + "px)",
                            }}
                        >
                            TVDesk
                        </div>
                        <div
                            aria-hidden
                            style={{
                                position: "absolute",
                                inset: "-16% -12%",
                                pointerEvents: "none",
                                opacity: enter * 0.92,
                                background:
                                    "linear-gradient(151deg,transparent 37%,#9b693612 43%,#a9754740 48%,#dfad7570 51%,#ffdaa68a 52%,#e9ad6d44 54%,#a46f3d16 59%,transparent 64%)",
                                filter: "blur(9px)",
                                transform:
                                    "translateY(" + (14 - merge * 24) + "px)",
                            }}
                        />
                        <div
                            style={{
                                position: "absolute",
                                inset: "20% 3% 9%",
                                display: "grid",
                                gridTemplateColumns: "repeat(3,minmax(0,1fr))",
                                gap: "1.5%",
                                opacity: enter,
                            }}
                        >
                            {[0, 1, 2].map((i) => {
                                const drop = ease((p - 0.39 - i * 0.026) / 0.23)
                                return (
                                    <article
                                        key={i}
                                        style={{
                                            border:
                                                active === i
                                                    ? "2px solid #d6f4ff"
                                                    : "1px solid #bfe8f3a0",
                                            borderRadius: 18,
                                            padding: "clamp(6px,1.7vw,24px)",
                                            boxSizing: "border-box",
                                            background: glass,
                                            transform:
                                                "translate(" +
                                                (1 - i) * merge * 105 +
                                                "%," +
                                                (1 - drop) * -115 +
                                                "%) skewY(" +
                                                (1 - drop) * (i - 1) * 14 +
                                                "deg)",
                                            opacity: drop * (1 - merge),
                                        }}
                                    >
                                        {categories[i]}
                                    </article>
                                )
                            })}
                            <article
                                style={{
                                    position: "absolute",
                                    inset: 0,
                                    border: "1px solid #bfe8f3a0",
                                    borderRadius: 18,
                                    padding: 24,
                                    background: glass,
                                    opacity: merge,
                                    transform:
                                        "scaleX(" + (0.18 + 0.82 * merge) + ")",
                                    pointerEvents: "none",
                                }}
                            >
                                TVDesk / Market
                            </article>
                        </div>
                        <div
                            style={{
                                position: "absolute",
                                bottom: "3%",
                                width: "100%",
                                textAlign: "center",
                                fontSize: 12,
                                letterSpacing: 2,
                            }}
                        >
                            {p < 0.97 ? "DESCE PARA AVANÇAR ↓" : "TVDesk"}
                        </div>
                    </div>
                </div>
            </div>
            <div
                style={{
                    position: "fixed",
                    zIndex: 20,
                    bottom: 22,
                    left: "50%",
                    transform: "translateX(-50%)",
                    display: "flex",
                    gap: 8,
                    padding: 8,
                    borderRadius: 999,
                    background: "rgba(10,17,23,.86)",
                    border: "1px solid rgba(255,255,255,.2)",
                    backdropFilter: "blur(16px)", display: typeof window !== "undefined" && window.innerWidth < 1024 ? "none" : "flex",
                }}
            >
                <button
                    type="button"
                    aria-pressed={!verticalCards}
                    onClick={() => setVerticalCards(false)}
                    style={{
                        border: 0,
                        borderRadius: 999,
                        padding: "10px 14px",
                        cursor: "pointer",
                        color: !verticalCards ? "#102331" : "#d7e3ea",
                        background: !verticalCards ? "#d7e3ea" : "transparent",
                    }}
                >
                    {"↔︎"} Horizontal
                </button>
                <button
                    type="button"
                    aria-pressed={verticalCards}
                    onClick={() => setVerticalCards(true)}
                    style={{
                        border: 0,
                        borderRadius: 999,
                        padding: "10px 14px",
                        cursor: "pointer",
                        color: verticalCards ? "#102331" : "#d7e3ea",
                        background: verticalCards ? "#d7e3ea" : "transparent",
                    }}
                >
                    {"↕︎"} Vertical
                </button>
            </div>
            <main
                style={{
                    display: "flex",
                    gap: 24,
                    flexDirection: verticalCards ? "column" : "row",
                    overflowX: verticalCards ? "clip" : "auto",
                    padding: "24px clamp(20px, 8vw, 120px) 64px",
                    scrollSnapType: verticalCards ? "none" : "x mandatory",
                }}
            >
                <section
                    aria-labelledby="produtos"
                    style={{
                        boxSizing: "border-box",
                        fontFamily: editorialFont,
                        containerType: "inline-size",
                        containerName: "tv-drivers",
                        minHeight: "70vh",
                        width: "min(86vw, 980px)",
                        flexShrink: 0,
                        scrollSnapAlign: "start",
                        borderRadius: 28,
                        padding: "clamp(26px, 5vw, 72px)",
                        color: "#090b0d",
                        background:
                            "radial-gradient(ellipse at 100% 48%, #eaf5fb 0%, transparent 49%), #ffffff",
                        border: "1px solid #e5edf1",
                    }}
                >
                    <p
                        style={{
                            color: "#090b0d",
                            margin: 0,
                            fontWeight: 650,
                            letterSpacing: "0.09em",
                            fontSize: 14,
                        }}
                    >
                        {t("/ Motoristas", "/ Drivers")}
                    </p>
                    <h2
                        id="produtos"
                        style={{
                            fontFamily: "sans-serif",
                            fontSize: "clamp(34px, 8vw, 112px)",
                            fontWeight: 400,
                            lineHeight: 1.16,
                            letterSpacing: "normal",
                            margin: "24px 0",
                        }}
                    >
                        {t(
                            "Encontre a frota certa, sem pagar nada.",
                            "Find the right fleet, free of charge."
                        )}
                    </h2>
                    <p
                        style={{
                            maxWidth: 620,
                            color: "#090b0d",
                            fontSize: 17,
                            lineHeight: 1.55,
                        }}
                    >
                        {t(
                            "Veja oportunidades reais, fale diretamente com as frotas e assine o contrato no telemóvel.",
                            "Browse real opportunities, talk directly to fleets and sign your contract on your phone."
                        )}
                    </p>
                    <style>{`
                        .tv-driver-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; list-style:none; margin:30px 0 0; padding:0; }
                        @container tv-drivers (max-width:480px) { .tv-driver-grid { grid-template-columns:minmax(0,1fr); gap:10px; } }
                        .tv-driver-tile { --glass-light:133,177,193; color:#FBF8F4; position:relative; isolation:isolate; overflow:hidden; min-width:0; padding:clamp(22px,3.3vw,36px); border-radius:20px; border:1px solid rgba(var(--glass-light),.24); background:linear-gradient(148deg,rgba(var(--glass-light),.095),transparent 50%),rgba(0,4,5,.96); backdrop-filter:blur(12px); box-shadow:inset 0 1px 0 rgba(255,255,255,.09),0 12px 24px rgba(0,0,0,.24); }
                        .tv-driver-tile:first-child { --glass-light:99,238,184; border-color:rgba(var(--glass-light),.64); }
                        .tv-driver-tile::before { content:""; display:block; width:38px; height:2px; margin-bottom:17px; background:linear-gradient(90deg,rgba(var(--glass-light),.95),transparent); }
                        .tv-driver-tile::after { content:""; position:absolute; z-index:-1; inset:0; pointer-events:none; background:linear-gradient(145deg,transparent 35%,rgba(var(--glass-light),.15) 50%,transparent 65%); opacity:.3; }
                        @media (hover:hover) { .tv-driver-tile:hover::after { opacity:1; } .tv-driver-tile:hover { border-color:rgba(var(--glass-light),.58); } }
                        @media (prefers-reduced-motion:no-preference) { .tv-driver-tile { transition:border-color .25s ease; } .tv-driver-tile::after { transition:opacity .35s ease; } }
                    `}</style>
                    <ul className="tv-driver-grid">
                        {[
                            [
                                t("100% gratuito", "100% free"),
                                t(
                                    "Criar conta, ver oportunidades, conversar com frotas e assinar contratos não custa nada ao motorista.",
                                    "Drivers can create an account, browse opportunities, chat with fleets and sign contracts for free."
                                ),
                            ],
                            [
                                t("Frotas verificadas", "Verified fleets"),
                                t(
                                    "O ícone azul identifica as frotas cuja identidade e licença de operador TVDE foram confirmadas.",
                                    "The blue badge identifies fleets whose identity and TVDE operator licence have been verified."
                                ),
                            ],
                            [
                                t("Contratos claros", "Clear contracts"),
                                t(
                                    "Leia e assine contratos Selo TVDesk no telemóvel. O PDF fica disponível depois de ambas as partes assinarem.",
                                    "Read and sign TVDesk Seal contracts on your phone. The PDF becomes available once both parties have signed."
                                ),
                            ],
                            [
                                t("Notícias do setor", "Industry news"),
                                t(
                                    "Acompanhe as novidades do IMT, do Portal das Finanças e do Diário da República sobre TVDE, IUC, IVA, seguros e combustível.",
                                    "Follow updates from Portugal’s mobility authority, tax portal and official gazette on TVDE, vehicle tax, VAT, insurance and fuel."
                                ),
                            ],
                        ].map(([title, description], index) => (
                            <li
                                key={title}
                                id={index === 3 ? "noticias" : undefined}
                                className="tv-driver-tile"
                            >
                                <h3
                                    style={{
                                        margin: "0 0 10px",
                                        fontSize: 21,
                                        fontWeight: 500,
                                    }}
                                >
                                    {title}
                                </h3>
                                <p
                                    style={{
                                        color: "#DDD4C7",
                                        margin: 0,
                                        fontSize: 16,
                                        lineHeight: 1.58,
                                    }}
                                >
                                    {description}
                                </p>
                            </li>
                        ))}
                    </ul>
                </section>
                <section
                    aria-labelledby="contratos"
                    style={{
                        minHeight: "70vh",
                        width: "min(86vw, 980px)",
                        flexShrink: 0,
                        scrollSnapAlign: "start",
                        borderRadius: 28,
                        padding:
                            "clamp(64px, 10vw, 140px) clamp(20px, 8vw, 120px)",
                        background:
                            "radial-gradient(ellipse at 18% 50%, rgba(174, 220, 255, 0.28) 0%, rgba(70, 130, 170, 0.12) 28%, transparent 62%)",
                        borderTop: "1px solid #ffffff20",
                    }}
                >
                    <p
                        style={{
                            color: "#a7b1bd",
                            letterSpacing: "0.18em",
                            fontSize: 12,
                        }}
                    >
                        02 / SERVICES
                    </p>
                    <h2
                        id="contratos"
                        style={{
                            fontSize: "clamp(42px, 8vw, 112px)",
                            fontWeight: 400,
                            margin: "24px 0",
                        }}
                    >
                        {isEnglish
                            ? "Contracts in minutes."
                            : "Contratos em minutos."}
                    </h2>
                    <p
                        style={{
                            maxWidth: 560,
                            color: "#b8c2cc",
                            fontSize: 18,
                        }}
                    >
                        {isEnglish
                            ? "Connect drivers, fleets and partners with confidence."
                            : "Liga motoristas, frotas e parceiros com confiança."}
                    </p>
                </section>
                <section
                    aria-labelledby="servicos"
                    style={{
                        boxSizing: "border-box",
                        fontFamily: editorialFont,
                        containerType: "inline-size",
                        containerName: "tv-drivers",
                        minHeight: "70vh",
                        width: "min(86vw, 980px)",
                        flexShrink: 0,
                        scrollSnapAlign: "start",
                        borderRadius: 28,
                        padding: "clamp(26px, 5vw, 72px)",
                        color: "#090b0d",
                        background:
                            "radial-gradient(ellipse at 100% 48%, #eaf5fb 0%, transparent 49%), #ffffff",
                        border: "1px solid #e5edf1",
                    }}
                >
                    <p
                        style={{
                            color: "#090b0d",
                            margin: 0,
                            fontWeight: 650,
                            letterSpacing: "0.09em",
                            fontSize: 14,
                        }}
                    >
                        {t("/ Frotas", "/ Fleets")}
                    </p>
                    <h2
                        id="servicos"
                        style={{
                            fontFamily: "sans-serif",
                            fontSize: "clamp(34px, 8vw, 112px)",
                            fontWeight: 400,
                            lineHeight: 1.16,
                            letterSpacing: "normal",
                            margin: "24px 0",
                        }}
                    >
                        {t(
                            "Contrate motoristas verificados mais depressa.",
                            "Hire verified drivers faster."
                        )}
                    </h2>
                    <p
                        style={{
                            maxWidth: 620,
                            color: "#090b0d",
                            fontSize: 17,
                            lineHeight: 1.55,
                        }}
                    >
                        {t(
                            "Publique oportunidades, converse com motoristas e assine contratos eletronicamente.",
                            "Post opportunities, talk to drivers and sign contracts electronically."
                        )}
                    </p>
                    <ul className="tv-driver-grid">
                        <li className="tv-driver-tile">
                            <h3
                                style={{
                                    margin: "0 0 16px",
                                    fontSize: 21,
                                    fontWeight: 500,
                                }}
                            >
                                {t(
                                    "Publique e encontre motoristas",
                                    "Post opportunities and find drivers"
                                )}
                            </h3>
                            <ul
                                style={{
                                    listStyle: "none",
                                    padding: 0,
                                    margin: 0,
                                    display: "grid",
                                    gap: 14,
                                    color: "#DDD4C7",
                                    fontSize: 16,
                                    lineHeight: 1.58,
                                }}
                            >
                                <li>
                                    <strong
                                        style={{
                                            color: "#FBF8F4",
                                            fontWeight: 550,
                                        }}
                                    >
                                        {t("Market", "Marketplace")}
                                    </strong>
                                    <br />
                                    {t(
                                        "Publique oportunidades com as condições, fotografias e vídeos da viatura.",
                                        "Post opportunities with your vehicle details, terms, photos and videos."
                                    )}
                                </li>
                                <li>
                                    <strong
                                        style={{
                                            color: "#FBF8F4",
                                            fontWeight: 550,
                                        }}
                                    >
                                        {t(
                                            "Motoristas verificados",
                                            "Verified drivers"
                                        )}
                                    </strong>
                                    <br />
                                    {t(
                                        "Identifique perfis com documentação validada e converse com os candidatos para marcar uma entrevista.",
                                        "Identify profiles with verified documents and chat with candidates to arrange an interview."
                                    )}
                                </li>
                            </ul>
                        </li>
                        <li className="tv-driver-tile">
                            <h3
                                style={{
                                    margin: "0 0 16px",
                                    fontSize: 21,
                                    fontWeight: 500,
                                }}
                            >
                                {t(
                                    "Formalize a contratação",
                                    "Finalise the hire"
                                )}
                            </h3>
                            <ul
                                style={{
                                    listStyle: "none",
                                    padding: 0,
                                    margin: 0,
                                    display: "grid",
                                    gap: 14,
                                    color: "#DDD4C7",
                                    fontSize: 16,
                                    lineHeight: 1.58,
                                }}
                            >
                                <li>
                                    <strong
                                        style={{
                                            color: "#FBF8F4",
                                            fontWeight: 550,
                                        }}
                                    >
                                        {t(
                                            "Contratos Selo TVDesk",
                                            "TVDesk Seal contracts"
                                        )}
                                    </strong>
                                    <br />
                                    {t(
                                        "Use modelos de prestação de serviços ou de trabalho e envie o contrato para assinatura eletrónica.",
                                        "Use service or employment agreement templates and send the contract for electronic signature."
                                    )}
                                </li>
                                <li>
                                    <strong
                                        style={{
                                            color: "#FBF8F4",
                                            fontWeight: 550,
                                        }}
                                    >
                                        {t(
                                            "Assine no telemóvel",
                                            "Sign on your phone"
                                        )}
                                    </strong>
                                    <br />
                                    {t(
                                        "Depois de ambas as partes assinarem, o PDF fica disponível na plataforma.",
                                        "Once both parties sign, the PDF is available on the platform."
                                    )}
                                </li>
                            </ul>
                        </li>
                    </ul>
                </section>
                <section
                    aria-labelledby="planos"
                    style={{
                        boxSizing: "border-box",
                        fontFamily: editorialFont,
                        containerType: "inline-size",
                        containerName: "tv-drivers",
                        minHeight: "70vh",
                        width: "min(86vw, 980px)",
                        flexShrink: 0,
                        scrollSnapAlign: "start",
                        borderRadius: 28,
                        padding: "clamp(26px, 5vw, 72px)",
                        color: "#090b0d",
                        background:
                            "radial-gradient(ellipse at 100% 48%, #eaf5fb 0%, transparent 49%), #ffffff",
                        border: "1px solid #e5edf1",
                    }}
                >
                    <p
                        style={{
                            color: "#090b0d",
                            margin: 0,
                            fontWeight: 650,
                            letterSpacing: "0.09em",
                            fontSize: 14,
                        }}
                    >
                        {t("/ Planos", "/ Plans")}
                    </p>
                    <h2
                        id="planos"
                        style={{
                            fontFamily: "sans-serif",
                            fontSize: "clamp(34px, 8vw, 112px)",
                            fontWeight: 400,
                            lineHeight: 1.16,
                            letterSpacing: "normal",
                            margin: "24px 0",
                        }}
                    >
                        {t(
                            "Escolha o plano da sua frota.",
                            "Choose your fleet's plan."
                        )}
                    </h2>
                    <p
                        style={{
                            maxWidth: 620,
                            color: "#090b0d",
                            fontSize: 17,
                            lineHeight: 1.55,
                        }}
                    >
                        {t(
                            "Mensais, sem fidelização. Pode mudar de plano ou cancelar quando quiser. Quanto maior o plano, mais alto aparece no Market.",
                            "Monthly, no lock-in. Change or cancel whenever you want. The higher the plan, the higher you appear in the Market."
                        )}
                    </p>
                    <style>{".tv-plan-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:14px; list-style:none; margin:30px 0 0; padding:0; } @container tv-drivers (max-width:720px) { .tv-plan-grid { grid-template-columns:minmax(0,1fr); gap:10px; } } .tv-plan-tile ul { list-style:none; margin:14px 0 0; padding:0; display:grid; gap:7px; } .tv-plan-tile li { font-size:15px; line-height:1.45; color:#DDD4C7; padding-left:16px; position:relative; } .tv-plan-tile li::before { content:'·'; position:absolute; left:4px; color:#EEB663; } .tv-plan-cta { display:inline-block; margin-top:18px; padding:11px 20px; border-radius:999px; font-size:15px; font-weight:600; text-decoration:none; color:#120C04; background:#EEB663; } .tv-plan-note { margin-top:18px; border-radius:20px; border:1px solid #d8e4ea; background:#f6fafc; padding:clamp(20px,3vw,30px); }"}</style>
                    <ul className="tv-plan-grid">
                        {[
                            [
                                t("Plano Base", "Base plan"),
                                "29,99 €",
                                t(
                                    "IVA incluído (24,38 € + 5,61 € de IVA)",
                                    "VAT included (€24.38 + €5.61 VAT)"
                                ),
                                [
                                    t(
                                        "7 contratos Selo TVDesk por mês",
                                        "7 TVDesk Seal contracts per month"
                                    ),
                                    t(
                                        "5 dias de destaque de anúncio por mês",
                                        "5 days of ad highlight per month"
                                    ),
                                    t(
                                        "Até 7 entrevistas por videochamada por mês, de até 15 min cada",
                                        "Up to 7 video-call interviews per month, up to 15 min each"
                                    ),
                                    t(
                                        "Feeds News e Breaking News",
                                        "News and Breaking News feeds"
                                    ),
                                    t(
                                        "5 % de desconto nos parceiros TVDesk",
                                        "5% off with TVDesk partners"
                                    ),
                                ],
                            ],
                            [
                                t("Plano Grow TVDesk", "Grow TVDesk plan"),
                                "55,00 €",
                                t(
                                    "IVA incluído (44,72 € + 10,28 € de IVA)",
                                    "VAT included (€44.72 + €10.28 VAT)"
                                ),
                                [
                                    t(
                                        "14 contratos Selo TVDesk por mês",
                                        "14 TVDesk Seal contracts per month"
                                    ),
                                    t(
                                        "10 dias de destaque de anúncio por mês",
                                        "10 days of ad highlight per month"
                                    ),
                                    t(
                                        "Até 14 entrevistas por videochamada por mês, de até 30 min cada",
                                        "Up to 14 video-call interviews per month, up to 30 min each"
                                    ),
                                    t(
                                        "Feeds News e Breaking News",
                                        "News and Breaking News feeds"
                                    ),
                                    t(
                                        "10 % de desconto nos parceiros TVDesk",
                                        "10% off with TVDesk partners"
                                    ),
                                    t(
                                        "Painel TVDesk (brevemente)",
                                        "TVDesk Panel (coming soon)"
                                    ),
                                ],
                            ],
                            [
                                t("Plano Premium", "Premium plan"),
                                "99,00 €",
                                t(
                                    "IVA incluído (80,49 € + 18,51 € de IVA)",
                                    "VAT included (€80.49 + €18.51 VAT)"
                                ),
                                [
                                    t(
                                        "21 contratos Selo TVDesk por mês",
                                        "21 TVDesk Seal contracts per month"
                                    ),
                                    t(
                                        "15 dias de destaque de anúncio por mês",
                                        "15 days of ad highlight per month"
                                    ),
                                    t(
                                        "Até 21 entrevistas por videochamada por mês, de até 1 hora cada",
                                        "Up to 21 video-call interviews per month, up to 1 hour each"
                                    ),
                                    t(
                                        "Feeds News e Breaking News",
                                        "News and Breaking News feeds"
                                    ),
                                    t(
                                        "15 % de desconto nos parceiros TVDesk",
                                        "15% off with TVDesk partners"
                                    ),
                                    t(
                                        "Painel TVDesk Pro (brevemente)",
                                        "TVDesk Pro Panel (coming soon)"
                                    ),
                                    t("Topo do Market", "Top of the Market"),
                                ],
                            ],
                        ].map(([nome, preco, iva, itens]) => (
                            <li
                                key={nome as string}
                                className="tv-driver-tile tv-plan-tile"
                            >
                                <h3
                                    style={{
                                        margin: "0 0 4px",
                                        fontSize: 21,
                                        fontWeight: 500,
                                    }}
                                >
                                    {nome}
                                </h3>
                                <p
                                    style={{
                                        margin: 0,
                                        fontSize: 28,
                                        fontWeight: 500,
                                    }}
                                >
                                    {preco}
                                    <span
                                        style={{
                                            fontSize: 15,
                                            color: "#DDD4C7",
                                        }}
                                    >
                                        {t(" / mês", " / month")}
                                    </span>
                                </p>
                                <p
                                    style={{
                                        margin: "4px 0 0",
                                        fontSize: 13,
                                        color: "#B2AA9F",
                                    }}
                                >
                                    {iva}
                                </p>
                                <ul>
                                    {(itens as string[]).map((x) => (
                                        <li key={x}>{x}</li>
                                    ))}
                                </ul>
                                <a className="tv-plan-cta" href="#app">
                                    {t("Subscrever na app", "Subscribe in the app")}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <div className="tv-plan-note">
                        <h3
                            style={{
                                margin: 0,
                                fontSize: 19,
                                fontWeight: 500,
                                color: "#090b0d",
                            }}
                        >
                            {t(
                                "Sem plano? Pague só o que usa.",
                                "No plan? Pay only for what you use."
                            )}
                        </h3>
                        <p
                            style={{
                                margin: "10px 0 0",
                                fontSize: 15,
                                lineHeight: 1.55,
                                color: "#3c4a52",
                            }}
                        >
                            {t(
                                "Contrato Selo TVDesk: 4,99 € por contrato enviado para assinatura (IVA incluído). Destaque de anúncio avulso: 4 dias por 4,99 € · 8 dias por 8,99 € · 15 dias por 14,99 € (IVA incluído). Os anúncios destacados são identificados como “Destaque”.",
                                "TVDesk Seal contract: €4.99 per contract sent for signature (VAT included). One-off ad highlight: 4 days for €4.99 · 8 days for €8.99 · 15 days for €14.99 (VAT included). Highlighted ads are labelled “Destaque”."
                            )}
                        </p>
                        <p
                            style={{
                                margin: "10px 0 0",
                                fontSize: 14,
                                lineHeight: 1.55,
                                color: "#5c6b73",
                            }}
                        >
                            {t(
                                "Pagamento com cartão (renovação automática), Apple Pay, MB WAY ou Multibanco. Os benefícios renovam-se todos os meses e não acumulam. ",
                                "Pay by card (auto-renewing), Apple Pay, MB WAY or Multibanco. Benefits renew every month and do not roll over. "
                            )}
                            <a
                                href="/legal#condicoes-planos"
                                style={{ color: "#7A541A" }}
                            >
                                {t(
                                    "Condições dos Planos e Serviços Pagos",
                                    "Plans and Paid Services Terms"
                                )}
                            </a>
                            {" · "}
                            <a
                                href="/legal#condicoes-pagamento"
                                style={{ color: "#7A541A" }}
                            >
                                {t(
                                    "Condições de Serviço e Pagamento",
                                    "Service and Payment Terms"
                                )}
                            </a>
                        </p>
                    </div>
                </section>
                <section
                    aria-labelledby="ecossistema"
                    style={{
                        minHeight: "70vh",
                        width: "min(86vw, 980px)",
                        flexShrink: 0,
                        scrollSnapAlign: "start",
                        borderRadius: 28,
                        padding:
                            "clamp(64px, 10vw, 140px) clamp(20px, 8vw, 120px)",
                        background:
                            "radial-gradient(ellipse at 18% 50%, rgba(174, 220, 255, 0.28) 0%, rgba(70, 130, 170, 0.12) 28%, transparent 62%)",
                        borderTop: "1px solid #ffffff20",
                    }}
                >
                    <p
                        style={{
                            color: "#a7b1bd",
                            letterSpacing: "0.18em",
                            fontSize: 12,
                        }}
                    >
                        03 / PARTNERS
                    </p>
                    <h2
                        id="ecossistema"
                        style={{
                            fontSize: "clamp(42px, 8vw, 112px)",
                            fontWeight: 400,
                            margin: "24px 0",
                        }}
                    >
                        {isEnglish
                            ? "The TVDesk ecosystem."
                            : "O ecossistema TVDesk."}
                    </h2>
                    <p
                        style={{
                            maxWidth: 560,
                            color: "#b8c2cc",
                            fontSize: 18,
                        }}
                    >
                        {isEnglish
                            ? "More opportunity, less uncertainty."
                            : "Mais oportunidades, menos incerteza."}
                    </p>
                </section>
                <section
                    aria-labelledby="parceiros"
                    style={{
                        boxSizing: "border-box",
                        fontFamily: editorialFont,
                        containerType: "inline-size",
                        containerName: "tv-drivers",
                        minHeight: "70vh",
                        width: "min(86vw, 980px)",
                        flexShrink: 0,
                        scrollSnapAlign: "start",
                        borderRadius: 28,
                        padding: "clamp(26px, 5vw, 72px)",
                        color: "#090b0d",
                        background:
                            "radial-gradient(ellipse at 100% 48%, #eaf5fb 0%, transparent 49%), #ffffff",
                        border: "1px solid #e5edf1",
                    }}
                >
                    <p
                        style={{
                            color: "#090b0d",
                            margin: 0,
                            fontWeight: 650,
                            letterSpacing: "0.09em",
                            fontSize: 14,
                        }}
                    >
                        {t("/ Parceiros", "/ Partners")}
                    </p>
                    <h2
                        id="parceiros"
                        style={{
                            fontFamily: "sans-serif",
                            fontSize: "clamp(34px, 8vw, 112px)",
                            fontWeight: 400,
                            lineHeight: 1.16,
                            letterSpacing: "normal",
                            margin: "24px 0",
                        }}
                    >
                        {t(
                            "Chegue a motoristas e frotas TVDE.",
                            "Reach TVDE drivers and fleets."
                        )}
                    </h2>
                    <p
                        style={{
                            maxWidth: 620,
                            color: "#090b0d",
                            fontSize: 17,
                            lineHeight: 1.55,
                        }}
                    >
                        {t(
                            "Ofereça descontos aos utilizadores TVDesk e receba pedidos de orçamento no seu portal.",
                            "Offer discounts to TVDesk users and receive quote requests in your portal."
                        )}
                    </p>
                    <ul
                        className="tv-driver-grid"
                        style={{ gridTemplateColumns: "minmax(0, 1fr)" }}
                    >
                        <li className="tv-driver-tile">
                            <h3
                                style={{
                                    margin: "0 0 16px",
                                    fontSize: 21,
                                    fontWeight: 500,
                                }}
                            >
                                {t(
                                    "Seja parceiro TVDesk",
                                    "Become a TVDesk partner"
                                )}
                            </h3>
                            <ul
                                style={{
                                    listStyle: "none",
                                    padding: 0,
                                    margin: 0,
                                    display: "grid",
                                    gap: 14,
                                    color: "#DDD4C7",
                                    fontSize: 16,
                                    lineHeight: 1.58,
                                }}
                            >
                                <li>
                                    <strong
                                        style={{
                                            color: "#FBF8F4",
                                            fontWeight: 550,
                                        }}
                                    >
                                        {t(
                                            "Pedidos de orçamento",
                                            "Quote requests"
                                        )}
                                    </strong>
                                    <br />
                                    {t(
                                        "Receba pedidos de motoristas e frotas interessados nos seus serviços. Consulte o histórico no seu portal e receba uma cópia por email.",
                                        "Get requests from drivers and fleets interested in your services. View the history in your portal and receive a copy by email."
                                    )}
                                </li>
                                <li>
                                    <strong
                                        style={{
                                            color: "#FBF8F4",
                                            fontWeight: 550,
                                        }}
                                    >
                                        {t(
                                            "Descontos na app",
                                            "In-app discounts"
                                        )}
                                    </strong>
                                    <br />
                                    {t(
                                        "O seu código de desconto pode aparecer na app para utilizadores com plano.",
                                        "Your discount code can appear in the app for users with a plan."
                                    )}
                                </li>
                                <li>
                                    <strong
                                        style={{
                                            color: "#FBF8F4",
                                            fontWeight: 550,
                                        }}
                                    >
                                        {t(
                                            "Áreas de parceria",
                                            "Partnership sectors"
                                        )}
                                    </strong>
                                    <br />
                                    {t(
                                        "Contabilidade, advocacia, oficinas, pneus, seguros, bancos, escolas de condução e serviços de registo.",
                                        "Accounting, legal services, workshops, tyres, insurance, banks, driving schools and registration services."
                                    )}
                                </li>
                            </ul>
                            <a
                                href="mailto:geral@tvdesk.pt?subject=Parceria%20TVDesk"
                                style={{
                                    display: "inline-block",
                                    marginTop: 24,
                                    padding: "10px 16px",
                                    borderRadius: 999,
                                    border: "1px solid #CDA974",
                                    color: "#FFE2B6",
                                    textDecoration: "underline",
                                    textUnderlineOffset: 4,
                                }}
                            >
                                {t(
                                    "Contactar sobre parcerias",
                                    "Ask about partnerships"
                                )}
                            </a>
                        </li>
                    </ul>
                    {/* Anúncios dos Partners no Mercado da app, apresentados como planos */}
                    <ul className="tv-plan-grid tv-partner-ads" style={{ marginTop: 24 }}>
                        <li className="tv-driver-tile tv-plan-tile">
                            <h3 style={{ margin: "0 0 4px", fontSize: 21, fontWeight: 500 }}>
                                {t("Anúncio grátis", "Free ad")}
                            </h3>
                            <p style={{ margin: 0, fontSize: 28, fontWeight: 500 }}>{t("0 €", "€0")}</p>
                            <p style={{ margin: "4px 0 0", fontSize: 13, color: "#B2AA9F" }}>
                                {t("Sem custos, sem prazo", "No cost, no time limit")}
                            </p>
                            <ul>
                                <li>{t("Anúncio na lista do Mercado da app", "Ad in the app Market list")}</li>
                                <li>{t("Fotos e vídeo do seu serviço", "Photos and video of your service")}</li>
                                <li>{t("Quem toca no anúncio pede-lhe orçamento", "Anyone who taps the ad can request a quote")}</li>
                            </ul>
                            <a className="tv-plan-cta" href="#seja-parceiro">
                                {t("Pedir acesso ao Portal", "Request Portal access")}
                            </a>
                        </li>
                        <li className="tv-driver-tile tv-plan-tile">
                            <h3 style={{ margin: "0 0 4px", fontSize: 21, fontWeight: 500 }}>
                                {t("Destaque de anúncio", "Ad highlight")}
                            </h3>
                            <p style={{ margin: 0, fontSize: 28, fontWeight: 500 }}>{t("desde 4,99 €", "from €4.99")}</p>
                            <p style={{ margin: "4px 0 0", fontSize: 13, color: "#B2AA9F" }}>
                                {t("IVA incluído · pagamento único, sem renovação", "VAT included · one-off payment, no renewal")}
                            </p>
                            <ul>
                                <li>{t("4 dias — 4,99 €", "4 days — €4.99")}</li>
                                <li>{t("8 dias — 8,99 €", "8 days — €8.99")}</li>
                                <li>{t("15 dias — 14,99 €", "15 days — €14.99")}</li>
                                <li>{t("Aparece nos destaques do Mercado", "Shown in the Market highlights")}</li>
                                <li>{t("Com vídeo, também nos reels do Início", "With a video, also in the Home reels")}</li>
                                <li>{t("Identificado como “Patrocinado”", "Labelled “Patrocinado” (Sponsored)")}</li>
                            </ul>
                            <a className="tv-plan-cta" href="https://partners.tvdesk.pt/#entrar">
                                {t("Destacar pelo Portal", "Highlight via the Portal")}
                            </a>
                        </li>
                    </ul>
                </section>
                <section
                    aria-labelledby="seja-parceiro"
                    style={{
                        boxSizing: "border-box",
                        fontFamily: editorialFont,
                        containerType: "inline-size",
                        containerName: "tv-drivers",
                        minHeight: "70vh",
                        width: "min(86vw, 980px)",
                        flexShrink: 0,
                        scrollSnapAlign: "start",
                        borderRadius: 28,
                        padding: "clamp(26px, 5vw, 72px)",
                        color: "#f2f3f6",
                        background:
                            "radial-gradient(ellipse at 12% 40%, rgba(99,238,184,0.16) 0%, transparent 58%), #0b1117",
                        border: "1px solid #ffffff1f",
                    }}
                >
                    <p
                        style={{
                            color: "#a7b1bd",
                            margin: 0,
                            letterSpacing: "0.18em",
                            fontSize: 12,
                        }}
                    >
                        {t("05 / SEJA PARCEIRO", "05 / BECOME A PARTNER")}
                    </p>
                    <h2
                        id="seja-parceiro"
                        style={{
                            fontSize: "clamp(34px, 7vw, 92px)",
                            fontWeight: 400,
                            lineHeight: 1.16,
                            margin: "24px 0",
                        }}
                    >
                        {t("Seja parceiro.", "Become a partner.")}
                    </h2>
                    <p
                        style={{
                            maxWidth: 620,
                            color: "#b8c2cc",
                            fontSize: 17,
                            lineHeight: 1.55,
                            margin: 0,
                        }}
                    >
                        {t(
                            "Deixe os seus dados e entramos em contacto em até 2 dias úteis.",
                            "Leave your details and we will get in touch within 2 working days."
                        )}
                    </p>
                    <FormularioParceiro isEnglish={isEnglish} />
                </section>
                <section
                    aria-labelledby="sobre"
                    style={{
                        minHeight: "70vh",
                        width: "min(86vw, 980px)",
                        flexShrink: 0,
                        scrollSnapAlign: "start",
                        borderRadius: 28,
                        padding:
                            "clamp(64px, 10vw, 140px) clamp(20px, 8vw, 120px)",
                        background:
                            "radial-gradient(ellipse at 18% 50%, rgba(174, 220, 255, 0.28) 0%, rgba(70, 130, 170, 0.12) 28%, transparent 62%)",
                        borderTop: "1px solid #ffffff20",
                    }}
                >
                    <p
                        style={{
                            color: "#a7b1bd",
                            letterSpacing: "0.18em",
                            fontSize: 12,
                        }}
                    >
                        04 / ABOUT
                    </p>
                    <h2
                        id="sobre"
                        style={{
                            fontSize: "clamp(42px, 8vw, 112px)",
                            fontWeight: 400,
                            margin: "24px 0",
                        }}
                    >
                        {isEnglish
                            ? "Technology that moves you."
                            : "Tecnologia para avançar."}
                    </h2>
                    <p
                        style={{
                            maxWidth: 560,
                            color: "#b8c2cc",
                            fontSize: 18,
                        }}
                    >
                        {isEnglish
                            ? "A Portuguese platform for professional mobility."
                            : "Uma plataforma portuguesa para a mobilidade profissional."}
                    </p>
                </section>
                <section
                    aria-labelledby="faq"
                    style={{
                        boxSizing: "border-box",
                        fontFamily: editorialFont,
                        containerType: "inline-size",
                        containerName: "tv-drivers",
                        minHeight: "70vh",
                        width: "min(86vw, 980px)",
                        flexShrink: 0,
                        scrollSnapAlign: "start",
                        borderRadius: 28,
                        padding: "clamp(26px, 5vw, 72px)",
                        color: "#090b0d",
                        background:
                            "radial-gradient(ellipse at 100% 48%, #eaf5fb 0%, transparent 49%), #ffffff",
                        border: "1px solid #e5edf1",
                    }}
                >
                    <p
                        style={{
                            color: "#090b0d",
                            margin: 0,
                            fontWeight: 650,
                            letterSpacing: "0.09em",
                            fontSize: 14,
                        }}
                    >
                        {t("/ Perguntas frequentes", "/ Frequently asked questions")}
                    </p>
                    <h2
                        id="faq"
                        style={{
                            fontFamily: "sans-serif",
                            fontSize: "clamp(34px, 8vw, 112px)",
                            fontWeight: 400,
                            lineHeight: 1.16,
                            letterSpacing: "normal",
                            margin: "24px 0",
                        }}
                    >
                        FAQ
                    </h2>
                    <style>{".tv-faq { margin:24px 0 0; display:grid; gap:10px; } .tv-faq details { border:1px solid #dde7ec; border-radius:18px; background:#fbfdfe; padding:16px 20px; } .tv-faq summary { cursor:pointer; font-size:17px; font-weight:600; color:#090b0d; list-style:none; } .tv-faq summary::-webkit-details-marker { display:none; } .tv-faq summary::after { content:'+'; float:right; color:#7A541A; font-weight:400; } .tv-faq details[open] summary::after { content:'–'; } .tv-faq p { margin:12px 0 0; font-size:15px; line-height:1.6; color:#3c4a52; }"}</style>
                    <div className="tv-faq">
                        {[
                            [
                                t(
                                    "A TVDesk é gratuita para motoristas?",
                                    "Is TVDesk free for drivers?"
                                ),
                                t(
                                    "Sim. Criar conta, ver oportunidades, conversar com frotas e assinar contratos é sempre gratuito para motoristas. Só os gestores de frota pagam, por contrato ou com um plano.",
                                    "Yes. Creating an account, browsing opportunities, talking to fleets and signing contracts is always free for drivers. Only fleet managers pay, per contract or with a plan."
                                ),
                            ],
                            [
                                t(
                                    "O que significa o ícone azul de verificado?",
                                    "What does the blue verified icon mean?"
                                ),
                                t(
                                    "Que a identidade foi confirmada pela Stripe Identity (documento e selfie) e que os documentos exigidos foram aprovados pela TVDesk e estão dentro da validade: carta de condução, certificado TVDE e registo criminal no caso dos motoristas; licença de operador TVDE, certidão permanente e sede no caso das frotas.",
                                    "That identity was confirmed by Stripe Identity (document and selfie) and the required documents were approved by TVDesk and are still valid: driving licence, TVDE certificate and criminal record for drivers; TVDE operator licence, company registration and registered office for fleets."
                                ),
                            ],
                            [
                                t(
                                    "Os contratos assinados na TVDesk são válidos?",
                                    "Are contracts signed on TVDesk valid?"
                                ),
                                t(
                                    "Os contratos Selo TVDesk usam assinatura eletrónica simples, que tem efeitos jurídicos e pode ser usada como prova (Regulamento eIDAS). Não é uma assinatura qualificada nem a Chave Móvel Digital. Os modelos são genéricos; o conteúdo final é da responsabilidade das partes.",
                                    "TVDesk Seal contracts use a simple electronic signature, which has legal effect and can be used as evidence (eIDAS Regulation). It is not a qualified signature nor the Portuguese Chave Móvel Digital. The templates are generic; the final content is the parties' responsibility."
                                ),
                            ],
                            [
                                t(
                                    "A TVDesk é empregadora ou operador TVDE?",
                                    "Is TVDesk an employer or a TVDE operator?"
                                ),
                                t(
                                    "Não. A TVDesk é uma plataforma que liga motoristas e frotas; não seleciona candidatos nem é parte nos contratos. A empresa que gere a TVDesk tem também, fora da plataforma, atividade de operador TVDE; se a sua frota usar a TVDesk, segue exatamente as mesmas regras que as outras frotas.",
                                    "No. TVDesk is a platform connecting drivers and fleets; it does not select candidates and is not a party to the contracts. The company behind TVDesk also operates as a TVDE operator outside the platform; if its fleet uses TVDesk, it follows exactly the same rules as any other fleet."
                                ),
                            ],
                            [
                                t(
                                    "Como funciona a ordem dos anúncios no Market?",
                                    "How does the ordering of ads in the Market work?"
                                ),
                                t(
                                    "No topo ficam os anúncios em destaque de frotas Premium, no máximo 7 dias seguidos por destaque. A seguir vêm os restantes destaques (planos Grow e Base, destaques pagos à parte e anúncios pagos de parceiros TVDesk) e depois os anúncios sem destaque, pela ordem do plano da frota (Premium, Grow, Base e sem plano). Dentro de cada grupo a ordem alterna para dar visibilidade equivalente. Os anúncios pagos são identificados.",
                                    "At the top are highlighted ads from Premium fleets, for at most 7 consecutive days per highlight. Next come the other highlights (Grow and Base plans, one-off paid highlights and paid ads from TVDesk partners), then ads without a highlight, ordered by the fleet's plan (Premium, Grow, Base and no plan). Within each group the order rotates to give equivalent visibility. Paid ads are labelled."
                                ),
                            ],
                            [
                                t(
                                    "Posso cancelar o plano quando quiser?",
                                    "Can I cancel my plan whenever I want?"
                                ),
                                t(
                                    "Sim, a qualquer momento na app, sem custos. O plano fica ativo até ao fim do período já pago. Na primeira subscrição, se cancelar nos primeiros 14 dias sem ter usado nenhum benefício, devolvemos o valor total.",
                                    "Yes, at any time in the app, at no cost. The plan stays active until the end of the period already paid for. On a first subscription, if you cancel within 14 days without having used any benefit, we refund the full amount."
                                ),
                            ],
                            [
                                t(
                                    "Que formas de pagamento aceitam?",
                                    "Which payment methods do you accept?"
                                ),
                                t(
                                    "Cartão (com renovação automática), Apple Pay, MB WAY e Multibanco. Os pagamentos são processados pela Viva.com e é emitida fatura com o NIF que indicar.",
                                    "Card (auto-renewing), Apple Pay, MB WAY and Multibanco. Payments are processed by Viva.com and an invoice is issued with the tax number you provide."
                                ),
                            ],
                            [
                                t(
                                    "Onde ficam guardados os meus dados?",
                                    "Where is my data stored?"
                                ),
                                t(
                                    "Na União Europeia (servidores em Paris), com acesso protegido por utilizador. O registo criminal e os comprovativos são apagados 30 dias depois da análise.",
                                    "In the European Union (servers in Paris), with per-user access control. Criminal records and supporting documents are deleted 30 days after review."
                                ),
                            ],
                        ].map(([pergunta, resposta]) => (
                            <details key={pergunta}>
                                <summary>{pergunta}</summary>
                                <p>{resposta}</p>
                            </details>
                        ))}
                    </div>
                    <p
                        style={{
                            margin: "18px 0 0",
                            fontSize: 14,
                            color: "#5c6b73",
                        }}
                    >
                        <a
                            href="/legal#privacidade"
                            style={{ color: "#7A541A" }}
                        >
                            {t(
                                "Saiba mais na Política de Privacidade",
                                "Read more in the Privacy Policy"
                            )}
                        </a>
                    </p>
                </section>
                <section
                    aria-labelledby="contactos"
                    style={{
                        boxSizing: "border-box",
                        fontFamily: editorialFont,
                        containerType: "inline-size",
                        containerName: "tv-drivers",
                        minHeight: "70vh",
                        width: "min(86vw, 980px)",
                        flexShrink: 0,
                        scrollSnapAlign: "start",
                        borderRadius: 28,
                        padding: "clamp(26px, 5vw, 72px)",
                        color: "#f2f3f6",
                        background:
                            "radial-gradient(ellipse at 18% 50%, rgba(174, 220, 255, 0.28) 0%, rgba(70, 130, 170, 0.12) 28%, transparent 62%), #080a0d",
                        border: "1px solid #ffffff1f",
                    }}
                >
                    <p
                        style={{
                            color: "#a7b1bd",
                            margin: 0,
                            letterSpacing: "0.18em",
                            fontSize: 12,
                        }}
                    >
                        {t("07 / CONTACTOS", "07 / CONTACT")}
                    </p>
                    <h2
                        id="contactos"
                        style={{
                            fontSize: "clamp(34px, 7vw, 92px)",
                            fontWeight: 400,
                            lineHeight: 1.16,
                            margin: "24px 0",
                        }}
                    >
                        {t("Fale connosco.", "Talk to us.")}
                    </h2>
                    <ul className="tv-driver-grid">
                        <li className="tv-driver-tile">
                            <h3
                                style={{
                                    margin: "0 0 10px",
                                    fontSize: 21,
                                    fontWeight: 500,
                                }}
                            >
                                {t("Apoio", "Support")}
                            </h3>
                            <p
                                style={{
                                    color: "#DDD4C7",
                                    margin: 0,
                                    fontSize: 16,
                                    lineHeight: 1.5,
                                }}
                            >
                                {t(
                                    "Dúvidas, pagamentos e reclamações.",
                                    "Questions, payments and complaints."
                                )}
                                <br />
                                <a
                                    href="mailto:apoio@tvdesk.pt"
                                    style={{ color: "#b9e7ff" }}
                                >
                                    apoio@tvdesk.pt
                                </a>
                            </p>
                        </li>
                        <li className="tv-driver-tile">
                            <h3
                                style={{
                                    margin: "0 0 10px",
                                    fontSize: 21,
                                    fontWeight: 500,
                                }}
                            >
                                {t("Parcerias", "Partnerships")}
                            </h3>
                            <p
                                style={{
                                    color: "#DDD4C7",
                                    margin: 0,
                                    fontSize: 16,
                                    lineHeight: 1.5,
                                }}
                            >
                                {t(
                                    "Quer oferecer descontos aos utilizadores?",
                                    "Want to offer discounts to users?"
                                )}
                                <br />
                                <a
                                    href="#seja-parceiro"
                                    style={{ color: "#b9e7ff" }}
                                >
                                    {t(
                                        "Formulário Seja parceiro",
                                        "Become a partner form"
                                    )}
                                </a>
                            </p>
                        </li>
                        <li className="tv-driver-tile">
                            <h3
                                style={{
                                    margin: "0 0 10px",
                                    fontSize: 21,
                                    fontWeight: 500,
                                }}
                            >
                                {t("Morada", "Address")}
                            </h3>
                            <p
                                style={{
                                    color: "#DDD4C7",
                                    margin: 0,
                                    fontSize: 16,
                                    lineHeight: 1.5,
                                }}
                            >
                                Aduela Contemporânea, Lda
                                <br />
                                Rua Brunilde Júdice, Vivenda Costa, n.º 12, R/C
                                Esquerdo
                                <br />
                                1750-045 Lisboa
                            </p>
                        </li>
                        <li className="tv-driver-tile" id="app">
                            <h3
                                style={{
                                    margin: "0 0 10px",
                                    fontSize: 21,
                                    fontWeight: 500,
                                }}
                            >
                                {t("Obter a app", "Get the app")}
                            </h3>
                            <p
                                style={{
                                    color: "#DDD4C7",
                                    margin: 0,
                                    fontSize: 16,
                                    lineHeight: 1.5,
                                }}
                            >
                                {t(
                                    "Em breve na App Store e no Google Play. Funciona também no navegador do telemóvel, do tablet e do computador.",
                                    "Coming soon to the App Store and Google Play. It also works in the browser on phone, tablet and computer."
                                )}
                            </p>
                        </li>
                    </ul>
                    <p
                        style={{
                            margin: "22px 0 0",
                            fontSize: 13,
                            lineHeight: 1.6,
                            color: "#8b96a1",
                        }}
                    >
                        © 2026 Aduela Contemporânea, Lda
                        {" · "}
                        <a
                            href="https://www.livroreclamacoes.pt"
                            style={{ color: "#b9e7ff" }}
                        >
                            {t(
                                "Livro de Reclamações Eletrónico",
                                "Electronic Complaints Book"
                            )}
                        </a>
                        {" · "}
                        <a
                            href="/legal#legal"
                            style={{ color: "#b9e7ff" }}
                        >
                            {t("Informação legal", "Legal information")}
                        </a>
                    </p>
                </section>
            </main>
            <TVDeskFooter isEnglish={isEnglish} />
        </>
    )
}
function FormularioParceiro({ isEnglish }: { isEnglish: boolean }) {
    const t = (pt: string, en: string) => (isEnglish ? en : pt)
    const [estado, setEstado] = React.useState<"" | "a-enviar" | "ok" | "erro">(
        ""
    )
    const [aviso, setAviso] = React.useState("")

    const areas = isEnglish
        ? [
              "Accounting",
              "Lawyers",
              "Auto repair shop",
              "Tyres",
              "Insurance",
              "Bank",
              "Driving school",
              "Company registration",
              "Other",
          ]
        : [
              "Contabilidade",
              "Advogados",
              "Oficina mecânica",
              "Pneus",
              "Seguros",
              "Banco",
              "Escola de condução",
              "Registos / IRN",
              "Outra",
          ]

    async function enviar(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const form = e.currentTarget
        const fd = new FormData(form)
        const d: Record<string, string | boolean> = {}
        fd.forEach((v, k) => {
            d[k] = typeof v === "string" ? v.trim() : ""
        })
        d.consent = !!fd.get("consent")
        if (
            !d.empresa ||
            !d.area ||
            !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(d.email || ""))
        ) {
            setEstado("erro")
            setAviso(
                t(
                    "Preencha a empresa, a área e um email válido.",
                    "Please fill in the company, the area and a valid email."
                )
            )
            return
        }
        if (d.nipc && !/^\d{9}$/.test(String(d.nipc))) {
            setEstado("erro")
            setAviso(
                t("O NIPC tem 9 algarismos.", "The tax number has 9 digits.")
            )
            return
        }
        if (!d.consent) {
            setEstado("erro")
            setAviso(
                t(
                    "Para continuar, aceite a Política de Privacidade.",
                    "To continue, please accept the Privacy Policy."
                )
            )
            return
        }
        setEstado("a-enviar")
        setAviso("")
        let ok = false
        try {
            const r = await fetch(
                "https://aduela.app.n8n.cloud/webhook/tvdesk-seja-parceiro",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(d),
                }
            )
            ok = r.ok
        } catch {
            ok = false
        }
        if (ok) {
            form.reset()
            setEstado("ok")
            setAviso(
                t(
                    "Obrigado! Recebemos o seu pedido e entramos em contacto em breve.",
                    "Thank you! We have received your request and will be in touch shortly."
                )
            )
        } else {
            setEstado("erro")
            setAviso(
                t(
                    "Não foi possível enviar. Tente de novo ou escreva para apoio@tvdesk.pt.",
                    "We could not send it. Please try again or write to apoio@tvdesk.pt."
                )
            )
        }
    }

    return (
        <form onSubmit={enviar} noValidate>
            <style>{".tv-form { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; margin-top:26px; } @container tv-drivers (max-width:620px) { .tv-form { grid-template-columns:minmax(0,1fr); } } .tv-form label { display:block; font-size:13px; color:#a7b1bd; margin-bottom:6px; } .tv-form input, .tv-form select, .tv-form textarea { width:100%; box-sizing:border-box; font:inherit; font-size:16px; color:#f2f3f6; background:rgba(255,255,255,.04); border:1px solid #ffffff26; border-radius:14px; padding:12px 14px; } .tv-form input:focus, .tv-form select:focus, .tv-form textarea:focus { outline:none; border-color:#EEB663; } .tv-form select option { color:#0b1117; } .tv-form .span2 { grid-column:1/-1; } .tv-consent { display:flex; gap:10px; align-items:flex-start; font-size:14px; line-height:1.5; color:#b8c2cc; margin-top:16px; } .tv-consent input { width:18px; height:18px; flex:0 0 auto; margin-top:2px; } .tv-send { margin-top:18px; padding:13px 26px; border:none; border-radius:999px; font:inherit; font-size:16px; font-weight:600; color:#120C04; background:#EEB663; cursor:pointer; } .tv-send[disabled] { opacity:.6; cursor:default; } .tv-msg { margin-top:14px; font-size:15px; }"}</style>
            <div className="tv-form">
                <div>
                    <label htmlFor="p-empresa">
                        {t("Empresa *", "Company *")}
                    </label>
                    <input id="p-empresa" name="empresa" maxLength={120} />
                </div>
                <div>
                    <label htmlFor="p-nipc">
                        {t("NIPC", "Tax number")}
                    </label>
                    <input id="p-nipc" name="nipc" inputMode="numeric" maxLength={9} />
                </div>
                <div>
                    <label htmlFor="p-area">{t("Área *", "Area *")}</label>
                    <select id="p-area" name="area" defaultValue="">
                        <option value="" disabled>
                            {t("Escolha…", "Choose…")}
                        </option>
                        {areas.map((a) => (
                            <option key={a} value={a}>
                                {a}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="p-zona">{t("Zona", "Area covered")}</label>
                    <input id="p-zona" name="zona" maxLength={80} />
                </div>
                <div>
                    <label htmlFor="p-contacto">
                        {t("Nome de contacto", "Contact name")}
                    </label>
                    <input id="p-contacto" name="contacto" maxLength={120} />
                </div>
                <div>
                    <label htmlFor="p-telefone">
                        {t("Telefone", "Phone")}
                    </label>
                    <input id="p-telefone" name="telefone" maxLength={40} />
                </div>
                <div>
                    <label htmlFor="p-email">Email *</label>
                    <input id="p-email" name="email" type="email" maxLength={160} />
                </div>
                <div>
                    <label htmlFor="p-website">Website</label>
                    <input id="p-website" name="website" maxLength={160} />
                </div>
                <div className="span2">
                    <label htmlFor="p-mensagem">
                        {t("Mensagem", "Message")}
                    </label>
                    <textarea id="p-mensagem" name="mensagem" rows={3} maxLength={1200} />
                </div>
            </div>
            <label className="tv-consent">
                <input type="checkbox" name="consent" />
                <span>
                    {t(
                        "Aceito que a TVDesk use estes dados para responder ao pedido de parceria, nos termos da ",
                        "I agree that TVDesk may use these details to answer this partnership request, under the "
                    )}
                    <a href="/legal#privacidade" style={{ color: "#b9e7ff" }}>
                        {t("Política de Privacidade", "Privacy Policy")}
                    </a>
                    .
                </span>
            </label>
            <button
                className="tv-send"
                type="submit"
                disabled={estado === "a-enviar"}
            >
                {estado === "a-enviar"
                    ? t("A enviar…", "Sending…")
                    : t("Enviar pedido", "Send request")}
            </button>
            {aviso ? (
                <p
                    className="tv-msg"
                    style={{ color: estado === "ok" ? "#EEB663" : "#ff9f9f" }}
                >
                    {aviso}
                </p>
            ) : null}
        </form>
    )
}

function FooterLink({
    children,
    href,
}: {
    children: React.ReactNode
    href?: string
}) {
    const [over, setOver] = React.useState(false)
    const style: React.CSSProperties = {
        color: over ? "#238aff" : "#b9bec6",
        textDecoration: "none",
        transition: "color .2s",
        fontSize: 13,
        lineHeight: 1.7,
        display: "inline-block",
        overflowWrap: "anywhere",
    }
    return href ? (
        <a
            href={href}
            style={style}
            onMouseEnter={() => setOver(true)}
            onMouseLeave={() => setOver(false)}
            onFocus={() => setOver(true)}
            onBlur={() => setOver(false)}
        >
            {children}
        </a>
    ) : (
        <span style={style}>{children}</span>
    )
}

function TVDeskFooter({ isEnglish }: { isEnglish: boolean }) {
    const container = React.useRef<HTMLElement>(null)
    const [width, setWidth] = React.useState(1200)
    React.useEffect(() => {
        const el = container.current
        if (!el) return
        const observer = new ResizeObserver((entries) =>
            setWidth(entries[0].contentRect.width)
        )
        observer.observe(el)
        return () => observer.disconnect()
    }, [])
    const mobile = width < 600
    const columns = [
        {
            title: isEnglish ? "Products" : "Produtos",
            items: isEnglish
                ? ["TVDesk", "TVDesk App", "Market", "TVDesk Seal Contracts"]
                : ["TVDesk", "App TVDesk", "Market", "Contratos Selo TVDesk"],
        },
        {
            title: isEnglish ? "Services" : "Serviços",
            items: [
                ...(isEnglish
                    ? ["Drivers", "Fleets", "Plans", "Industry news"]
                    : ["Motoristas", "Frotas", "Planos", "Notícias do setor"]),
            ],
        },
        {
            title: isEnglish ? "Partners" : "Parceiros",
            items: [
                ...(isEnglish
                    ? [
                          "TVDesk Partners",
                          "Banks",
                          "Accounting",
                          "Law",
                          "Auto Repair Shop",
                      ]
                    : [
                          "Partners TVDesk",
                          "Bancos",
                          "Contabilidade",
                          "Advocacia",
                          "Oficina Mecânica",
                      ]),
            ],
        },
        {
            title: isEnglish ? "Contact" : "Contacto",
            items: [
                ...(isEnglish
                    ? [
                          "Contact us",
                          "Request a quote",
                          "geral@tvdesk.pt",
                          "Lisbon / Portugal",
                      ]
                    : [
                          "Fale connosco",
                          "Pedir orçamento",
                          "geral@tvdesk.pt",
                          "Portugal",
                      ]),
            ],
        },
    ]
    const destinos: Record<string, string> = {
        TVDesk: "#produtos",
        "App TVDesk": "#app",
        "TVDesk App": "#app",
        Market: "#servicos",
        "Contratos Selo TVDesk": "#contratos",
        "TVDesk Seal Contracts": "#contratos",
        Motoristas: "#produtos",
        Drivers: "#produtos",
        Frotas: "#servicos",
        Fleets: "#servicos",
        Planos: "#planos",
        Plans: "#planos",
        "Notícias do setor": "#noticias",
        "Industry news": "#noticias",
        "Partners TVDesk": "#parceiros",
        "TVDesk Partners": "#parceiros",
        Bancos: "#parceiros",
        Banks: "#parceiros",
        Contabilidade: "#parceiros",
        Accounting: "#parceiros",
        Advocacia: "#parceiros",
        Law: "#parceiros",
        "Oficina Mecânica": "#parceiros",
        "Auto Repair Shop": "#parceiros",
        "Fale connosco": "#contactos",
        "Contact us": "#contactos",
        "Pedir orçamento": "#seja-parceiro",
        "Request a quote": "#seja-parceiro",
        "geral@tvdesk.pt": "mailto:geral@tvdesk.pt",
    }
    const rule = "1px solid #ffffff20"
    return (
        <footer
            ref={container}
            aria-label="Rodapé TVDesk"
            style={{
                background: "#080a0d",
                color: "#f2f3f6",
                width: "100%",
                boxSizing: "border-box",
                fontFamily: editorialFont,
                overflow: "hidden",
                padding: mobile ? "0 24px" : "0 clamp(32px,5vw,80px)",
            }}
        >
            <div style={{ maxWidth: 1440, margin: "0 auto" }}>
                <div
                    style={{
                        padding: mobile ? "32px 0" : "40px 0",
                        borderBottom: rule,
                        marginBottom: mobile ? 40 : 56,
                    }}
                >
                    <svg
                        role="img"
                        aria-label="TVDesk"
                        viewBox="0 0 300 123"
                        width="140"
                        height="57"
                        style={{
                            display: "block",
                            width: mobile ? 110 : 140,
                            maxWidth: "100%",
                            height: "auto",
                        }}
                    >
                        <path
                            transform="translate(12 5) scale(.7504 1.12)"
                            d="M7 82h31q6 0 9-6l4-8q2-4 4 2l6 19q2 5 4-1l7-24q2-7 4 0l8 31q2 9 5-1l9-39q2-8 4 1l10 45q2 10 5-2l8-30q2-6 4 1l4 12h17l24-59q2-5 4 0l24 59h11q6 0 9-7l7-16q2-5 4 1l9 30q2 7 5-1l7-19q2-6 4 0l5 12h14q5 0 8-6l4-8q2-4 4 2l6 15q2 5 5-3l5-10q2-4 5 1l5 9h44"
                            fill="none"
                            stroke="#ffffff"
                            strokeWidth="1.25"
                            vectorEffect="non-scaling-stroke"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: mobile
                            ? "1fr"
                            : width < 1000
                              ? "repeat(2,minmax(0,1fr))"
                              : "repeat(4,minmax(0,1fr))",
                        gap: mobile ? 32 : "48px 32px",
                        padding: "0 0 64px",
                        borderBottom: rule,
                    }}
                >
                    {columns.map((col) => (
                        <section key={col.title} aria-label={col.title}>
                            <h2
                                style={{
                                    fontSize: 11,
                                    fontWeight: 600,
                                    letterSpacing: ".12em",
                                    textTransform: "uppercase",
                                    margin: "0 0 22px",
                                    color: "#f2f3f6",
                                }}
                            >
                                {col.title}
                            </h2>
                            <ul
                                style={{
                                    listStyle: "none",
                                    padding: 0,
                                    margin: 0,
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 12,
                                }}
                            >
                                {col.items.map((label) => (
                                    <li key={label}>
                                        <FooterLink href={destinos[label]}>
                                            {label}
                                        </FooterLink>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))}
                </div>
                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        gap: 24,
                        padding: "26px 0 32px",
                        alignItems: "center",
                    }}
                >
                    <span style={{ fontSize: 11, color: "#7e8792" }}>
                        © TVDesk
                    </span>
                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "12px 24px",
                        }}
                    >
                        {[
                            {
                                label: isEnglish
                                    ? "Privacy Policy"
                                    : "Política de Privacidade",
                                href: "/legal#privacidade",
                            },
                            {
                                label: isEnglish ? "Terms" : "Termos",
                                href: "/legal#termos",
                            },
                            {
                                label: "Cookies",
                                href: "/legal#cookies",
                            },
                            {
                                label: isEnglish
                                    ? "Legal information"
                                    : "Informação legal",
                                href: "/legal#legal",
                            },
                            {
                                label: isEnglish
                                    ? "Complaints Book"
                                    : "Livro de Reclamações",
                                href: "https://www.livroreclamacoes.pt",
                            },
                        ].map((item) => (
                            <FooterLink key={item.label} href={item.href}>
                                {item.label}
                            </FooterLink>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    )
}
