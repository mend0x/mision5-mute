export default function Cabecera({ oscuro, cambiarTema }){

    const estiloEnlace = "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mute-oscuro dark:focus-visible:outline-mute-marca"

    return(

        <header className="border-b border-borde bg-superficie">

            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-3 py-3 md:gap-6 md:px-8 md:py-4">

                <a
                    href="#producto"
                    className="inline-flex min-h-11 items-center rounded-md font-display text-xl font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mute-oscuro dark:focus-visible:outline-mute-marca md:text-2xl"
                >
                    MUTE.
                </a>

                <nav
                    aria-label="Navegacion principal"
                    className="flex items-center gap-2 text-xs font-medium md:gap-6 md:text-sm"
                >

                    <a href="#producto" className={estiloEnlace}>
                        Producto
                    </a>

                    <a href="#estados" className={estiloEnlace}>
                        Estados
                    </a>

                    <a href="#precio" className={estiloEnlace}>
                        Precio
                    </a>

                </nav>

                <button
                    type="button"
                    onClick={cambiarTema}
                    className="min-h-11 cursor-pointer rounded-lg bg-mute-marca px-2 py-2 text-xs font-semibold text-mute-oscuro transition hover:bg-mute-marca-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mute-oscuro dark:focus-visible:outline-mute-marca md:px-4 md:text-sm"
                >
                    {oscuro ? "Modo claro" : "Modo oscuro"}
                </button>

            </div>

        </header>

    )
}