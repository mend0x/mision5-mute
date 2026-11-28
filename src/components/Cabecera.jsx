export default function Cabecera({ oscuro, cambiarTema }){

    return(
        <header className="flex flex-col items-center justify-between gap-4 px-6 py-4 border-b border-mute-borde dark:border-mute-borde-oscuro md:flex-row">

            <a href="#" className="text-2xl font-black tracking-tight">
                MUTE.
            </a>

            <nav className="flex items-center gap-4 text-sm font-medium">
                <a href="#producto">Producto</a>
                <a href="#estados">Estados</a>
                <a href="#precio">Precio</a>
            </nav>

            <button
                type="button"
                onClick={cambiarTema}
                aria-pressed={oscuro}
                className="min-h-11 rounded-lg bg-mute-marca text-mute-oscuro px-4 py-2 font-semibold cursor-pointer hover:bg-lime-400 transition focus-visible:ring-2 focus-visible:ring-mute-oscuro dark:focus-visible:ring-mute-marca"
            >
                {oscuro ? "Modo claro" : "Modo oscuro"}
            </button>

        </header>
    )
}