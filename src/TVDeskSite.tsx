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
        ? ["Products", "Services", "Partners", "Contact"]
        : ["Produtos", "Serviços", "Parceiros", "Contactos"]
    const navCategoryIndices = [0, 1, 2, 3] as const
    const menus: Record<number, [string, string][]> = isEnglish
        ? {
              0: [
                  ["", "#produtos"],
                  ["", "#app"],
                  ["", "#servicos"],
                  ["", "#contratos"],
              ],
              1: [
                  ["", "#planos"],
                  ["", "#planos"],
                  ["", "#planos"],
                  ["", "#planos"],
              ],
              2: [
                  ["", "#parceiros"],
                  ["", "#seja-parceiro"],
                  ["", "#parceiros"],
                  ["", "#parceiros"],
                  ["", "#parceiros"],
              ],
              3: [
                  ["", "#noticias"],
                  ["", "#faq"],
                  ["", "#contactos"],
                  ["", "/legal#legal"],
              ],
          }
        : {
              0: [
                  ["", "#produtos"],
                  ["", "#app"],
                  ["", "#servicos"],
                  ["", "#contratos"],
              ],
              1: [
                  ["", "#planos"],
                  ["", "#planos"],
                  ["", "#planos"],
                  ["", "#planos"],
              ],
              2: [
                  ["", "#parceiros"],
                  ["", "#seja-parceiro"],
                  ["", "#parceiros"],
                  ["", "#parceiros"],
                  ["", "#parceiros"],
              ],
              3: [
                  ["", "#noticias"],
                  ["", "#faq"],
                  ["", "#contactos"],
                  ["", "/legal#legal"],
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
        "linear-gradient(125deg,#071b2b 0%,#0e3452 24%,#124465 48%,#3893CF 67%,#11486C 82%,#061a29 100%)"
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
                            aria-label="Aduela Contemporânea — início"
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
                            Aduela/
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
                            /Contemporânea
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
                                    "linear-gradient(151deg,transparent 37%,#36689b12 43%,#4775a940 48%,#75addf70 51%,#a6daff8a 52%,#6dade944 54%,#3d6fa416 59%,transparent 64%)",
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
                                Aduela Contemporânea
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
                            {p < 0.97 ? "DESCE PARA AVANÇAR ↓" : "Aduela"}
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
                        {t("", "")}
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
                        {t("", "")}
                    </h2>
                    <p
                        style={{
                            maxWidth: 620,
                            color: "#090b0d",
                            fontSize: 17,
                            lineHeight: 1.55,
                        }}
                    >
                        {t("", "")}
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
                                t("", ""),
                                t("", ""),
                            ],
                            [
                                t("", ""),
                                t("", ""),
                            ],
                            [
                                t("", ""),
                                t("", ""),
                            ],
                            [
                                t("", ""),
                                t("", ""),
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
                        {isEnglish ? "" : ""}
                    </h2>
                    <p
                        style={{
                            maxWidth: 560,
                            color: "#b8c2cc",
                            fontSize: 18,
                        }}
                    >
                        {isEnglish ? "" : ""}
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
                        {t("", "")}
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
                        {t("", "")}
                    </h2>
                    <p
                        style={{
                            maxWidth: 620,
                            color: "#090b0d",
                            fontSize: 17,
                            lineHeight: 1.55,
                        }}
                    >
                        {t("", "")}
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
                                {t("", "")}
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
                                        {t("", "")}
                                    </strong>
                                    <br />
                                    {t("", "")}
                                </li>
                                <li>
                                    <strong
                                        style={{
                                            color: "#FBF8F4",
                                            fontWeight: 550,
                                        }}
                                    >
                                        {t("", "")}
                                    </strong>
                                    <br />
                                    {t("", "")}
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
                                {t("", "")}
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
                                        {t("", "")}
                                    </strong>
                                    <br />
                                    {t("", "")}
                                </li>
                                <li>
                                    <strong
                                        style={{
                                            color: "#FBF8F4",
                                            fontWeight: 550,
                                        }}
                                    >
                                        {t("", "")}
                                    </strong>
                                    <br />
                                    {t("", "")}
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
                        {t("", "")}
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
                        {t("", "")}
                    </h2>
                    <p
                        style={{
                            maxWidth: 620,
                            color: "#090b0d",
                            fontSize: 17,
                            lineHeight: 1.55,
                        }}
                    >
                        {t("", "")}
                    </p>
                    <style>{".tv-plan-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:14px; list-style:none; margin:30px 0 0; padding:0; } @container tv-drivers (max-width:720px) { .tv-plan-grid { grid-template-columns:minmax(0,1fr); gap:10px; } } .tv-plan-tile ul { list-style:none; margin:14px 0 0; padding:0; display:grid; gap:7px; } .tv-plan-tile li { font-size:15px; line-height:1.45; color:#DDD4C7; padding-left:16px; position:relative; } .tv-plan-tile li::before { content:'·'; position:absolute; left:4px; color:#EEB663; } .tv-plan-cta { display:inline-block; margin-top:18px; padding:11px 20px; border-radius:999px; font-size:15px; font-weight:600; text-decoration:none; color:#120C04; background:#EEB663; } .tv-plan-note { margin-top:18px; border-radius:20px; border:1px solid #d8e4ea; background:#f6fafc; padding:clamp(20px,3vw,30px); }"}</style>
                    <ul className="tv-plan-grid">
                        {[
                            [
                                t("", ""),
                                "29,99 €",
                                t("", ""),
                                [
                                    t("", ""),
                                    t("", ""),
                                    t("", ""),
                                    t("", ""),
                                    t("", ""),
                                ],
                            ],
                            [
                                t("", ""),
                                "55,00 €",
                                t("", ""),
                                [
                                    t("", ""),
                                    t("", ""),
                                    t("", ""),
                                    t("", ""),
                                    t("", ""),
                                    t("", ""),
                                ],
                            ],
                            [
                                t("", ""),
                                "99,00 €",
                                t("", ""),
                                [
                                    t("", ""),
                                    t("", ""),
                                    t("", ""),
                                    t("", ""),
                                    t("", ""),
                                    t("", ""),
                                    t("", ""),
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
                                        {t("", "")}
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
                                    {t("", "")}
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
                            {t("", "")}
                        </h3>
                        <p
                            style={{
                                margin: "10px 0 0",
                                fontSize: 15,
                                lineHeight: 1.55,
                                color: "#3c4a52",
                            }}
                        >
                            {t("", "")}
                        </p>
                        <p
                            style={{
                                margin: "10px 0 0",
                                fontSize: 14,
                                lineHeight: 1.55,
                                color: "#5c6b73",
                            }}
                        >
                            {t("", "")}
                            <a
                                href="/legal#condicoes-planos"
                                style={{ color: "#7A541A" }}
                            >
                                {t("", "")}
                            </a>
                            {" · "}
                            <a
                                href="/legal#condicoes-pagamento"
                                style={{ color: "#7A541A" }}
                            >
                                {t("", "")}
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
                        {isEnglish ? "" : ""}
                    </h2>
                    <p
                        style={{
                            maxWidth: 560,
                            color: "#b8c2cc",
                            fontSize: 18,
                        }}
                    >
                        {isEnglish ? "" : ""}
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
                        {t("", "")}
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
                        {t("", "")}
                    </h2>
                    <p
                        style={{
                            maxWidth: 620,
                            color: "#090b0d",
                            fontSize: 17,
                            lineHeight: 1.55,
                        }}
                    >
                        {t("", "")}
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
                                {t("", "")}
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
                                        {t("", "")}
                                    </strong>
                                    <br />
                                    {t("", "")}
                                </li>
                                <li>
                                    <strong
                                        style={{
                                            color: "#FBF8F4",
                                            fontWeight: 550,
                                        }}
                                    >
                                        {t("", "")}
                                    </strong>
                                    <br />
                                    {t("", "")}
                                </li>
                                <li>
                                    <strong
                                        style={{
                                            color: "#FBF8F4",
                                            fontWeight: 550,
                                        }}
                                    >
                                        {t("", "")}
                                    </strong>
                                    <br />
                                    {t("", "")}
                                </li>
                            </ul>
                            <a
                                href="mailto:geral@aduelacontemporanea.pt?subject=Contacto"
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
                                {t("", "")}
                            </a>
                        </li>
                    </ul>
                    {/* Anúncios dos Partners no Mercado da app, apresentados como planos */}
                    <ul className="tv-plan-grid tv-partner-ads" style={{ marginTop: 24 }}>
                        <li className="tv-driver-tile tv-plan-tile">
                            <h3 style={{ margin: "0 0 4px", fontSize: 21, fontWeight: 500 }}>
                                {t("", "")}
                            </h3>
                            <p style={{ margin: 0, fontSize: 28, fontWeight: 500 }}>{t("", "")}</p>
                            <p style={{ margin: "4px 0 0", fontSize: 13, color: "#B2AA9F" }}>
                                {t("", "")}
                            </p>
                            <ul>
                                <li>{t("", "")}</li>
                                <li>{t("", "")}</li>
                                <li>{t("", "")}</li>
                            </ul>
                            <a className="tv-plan-cta" href="#seja-parceiro">
                                {t("", "")}
                            </a>
                        </li>
                        <li className="tv-driver-tile tv-plan-tile">
                            <h3 style={{ margin: "0 0 4px", fontSize: 21, fontWeight: 500 }}>
                                {t("", "")}
                            </h3>
                            <p style={{ margin: 0, fontSize: 28, fontWeight: 500 }}>{t("", "")}</p>
                            <p style={{ margin: "4px 0 0", fontSize: 13, color: "#B2AA9F" }}>
                                {t("", "")}
                            </p>
                            <ul>
                                <li>{t("", "")}</li>
                                <li>{t("", "")}</li>
                                <li>{t("", "")}</li>
                                <li>{t("", "")}</li>
                                <li>{t("", "")}</li>
                                <li>{t("", "")}</li>
                            </ul>
                            <a className="tv-plan-cta" href="https://partners.tvdesk.pt/#entrar">
                                {t("", "")}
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
                        {t("", "")}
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
                        {t("", "")}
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
                        {t("", "")}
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
                        {isEnglish ? "" : ""}
                    </h2>
                    <p
                        style={{
                            maxWidth: 560,
                            color: "#b8c2cc",
                            fontSize: 18,
                        }}
                    >
                        {isEnglish ? "" : ""}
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
                        {t("", "")}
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
                                t("", ""),
                                t("", ""),
                            ],
                            [
                                t("", ""),
                                t("", ""),
                            ],
                            [
                                t("", ""),
                                t("", ""),
                            ],
                            [
                                t("", ""),
                                t("", ""),
                            ],
                            [
                                t("", ""),
                                t("", ""),
                            ],
                            [
                                t("", ""),
                                t("", ""),
                            ],
                            [
                                t("", ""),
                                t("", ""),
                            ],
                            [
                                t("", ""),
                                t("", ""),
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
                            {t("", "")}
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
                        {t("", "")}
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
                        {t("", "")}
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
                                {t("", "")}
                            </h3>
                            <p
                                style={{
                                    color: "#DDD4C7",
                                    margin: 0,
                                    fontSize: 16,
                                    lineHeight: 1.5,
                                }}
                            >
                                {t("", "")}
                                <br />
                                <a
                                    href="mailto:geral@aduelacontemporanea.pt"
                                    style={{ color: "#b9e7ff" }}
                                >
                                    geral@aduelacontemporanea.pt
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
                                {t("", "")}
                            </h3>
                            <p
                                style={{
                                    color: "#DDD4C7",
                                    margin: 0,
                                    fontSize: 16,
                                    lineHeight: 1.5,
                                }}
                            >
                                {t("", "")}
                                <br />
                                <a
                                    href="#seja-parceiro"
                                    style={{ color: "#b9e7ff" }}
                                >
                                    {t("", "")}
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
                                {t("", "")}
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
                                {t("", "")}
                            </h3>
                            <p
                                style={{
                                    color: "#DDD4C7",
                                    margin: 0,
                                    fontSize: 16,
                                    lineHeight: 1.5,
                                }}
                            >
                                {t("", "")}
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
                            {t("", "")}
                        </a>
                        {" · "}
                        <a
                            href="/legal#legal"
                            style={{ color: "#b9e7ff" }}
                        >
                            {t("", "")}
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
                t("", "")
            )
            return
        }
        if (d.nipc && !/^\d{9}$/.test(String(d.nipc))) {
            setEstado("erro")
            setAviso(
                t("", "")
            )
            return
        }
        if (!d.consent) {
            setEstado("erro")
            setAviso(
                t("", "")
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
                t("", "")
            )
        } else {
            setEstado("erro")
            setAviso(
                t("", "")
            )
        }
    }

    return (
        <form onSubmit={enviar} noValidate>
            <style>{".tv-form { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; margin-top:26px; } @container tv-drivers (max-width:620px) { .tv-form { grid-template-columns:minmax(0,1fr); } } .tv-form label { display:block; font-size:13px; color:#a7b1bd; margin-bottom:6px; } .tv-form input, .tv-form select, .tv-form textarea { width:100%; box-sizing:border-box; font:inherit; font-size:16px; color:#f2f3f6; background:rgba(255,255,255,.04); border:1px solid #ffffff26; border-radius:14px; padding:12px 14px; } .tv-form input:focus, .tv-form select:focus, .tv-form textarea:focus { outline:none; border-color:#EEB663; } .tv-form select option { color:#0b1117; } .tv-form .span2 { grid-column:1/-1; } .tv-consent { display:flex; gap:10px; align-items:flex-start; font-size:14px; line-height:1.5; color:#b8c2cc; margin-top:16px; } .tv-consent input { width:18px; height:18px; flex:0 0 auto; margin-top:2px; } .tv-send { margin-top:18px; padding:13px 26px; border:none; border-radius:999px; font:inherit; font-size:16px; font-weight:600; color:#120C04; background:#EEB663; cursor:pointer; } .tv-send[disabled] { opacity:.6; cursor:default; } .tv-msg { margin-top:14px; font-size:15px; }"}</style>
            <div className="tv-form">
                <div>
                    <label htmlFor="p-empresa">
                        {t("", "")}
                    </label>
                    <input id="p-empresa" name="empresa" maxLength={120} />
                </div>
                <div>
                    <label htmlFor="p-nipc">
                        {t("", "")}
                    </label>
                    <input id="p-nipc" name="nipc" inputMode="numeric" maxLength={9} />
                </div>
                <div>
                    <label htmlFor="p-area">{t("", "")}</label>
                    <select id="p-area" name="area" defaultValue="">
                        <option value="" disabled>
                            {t("", "")}
                        </option>
                        {areas.map((a) => (
                            <option key={a} value={a}>
                                {a}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="p-zona">{t("", "")}</label>
                    <input id="p-zona" name="zona" maxLength={80} />
                </div>
                <div>
                    <label htmlFor="p-contacto">
                        {t("", "")}
                    </label>
                    <input id="p-contacto" name="contacto" maxLength={120} />
                </div>
                <div>
                    <label htmlFor="p-telefone">
                        {t("", "")}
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
                        {t("", "")}
                    </label>
                    <textarea id="p-mensagem" name="mensagem" rows={3} maxLength={1200} />
                </div>
            </div>
            <label className="tv-consent">
                <input type="checkbox" name="consent" />
                <span>
                    {t("", "")}
                    <a href="/legal#privacidade" style={{ color: "#b9e7ff" }}>
                        {t("", "")}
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
                    ? t("", "")
                    : t("", "")}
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
            title: isEnglish ? "" : "",
            items: isEnglish
                ? ["", "", "", ""]
                : ["", "", "", ""],
        },
        {
            title: isEnglish ? "" : "",
            items: [
                ...(isEnglish
                    ? ["", "", "", ""]
                    : ["", "", "", ""]),
            ],
        },
        {
            title: isEnglish ? "" : "",
            items: [
                ...(isEnglish
                    ? [
                          "",
                          "",
                          "",
                          "",
                          "",
                      ]
                    : [
                          "",
                          "",
                          "",
                          "",
                          "",
                      ]),
            ],
        },
        {
            title: isEnglish ? "" : "",
            items: [
                ...(isEnglish
                    ? [
                          "",
                          "",
                          "",
                          "",
                      ]
                    : [
                          "",
                          "",
                          "",
                          "",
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
        "geral@aduelacontemporanea.pt": "mailto:geral@aduelacontemporanea.pt",
    }
    const rule = "1px solid #ffffff20"
    return (
        <footer
            ref={container}
            aria-label="Rodapé Aduela Contemporânea"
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
                        aria-label=""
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
                        © Aduela Contemporânea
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
                                label: isEnglish ? "" : "",
                                href: "/legal#privacidade",
                            },
                            {
                                label: isEnglish ? "" : "",
                                href: "/legal#termos",
                            },
                            {
                                label: "Cookies",
                                href: "/legal#cookies",
                            },
                            {
                                label: isEnglish ? "" : "",
                                href: "/legal#legal",
                            },
                            {
                                label: isEnglish ? "" : "",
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
