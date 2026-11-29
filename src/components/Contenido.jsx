export default function Contenido(){

    const estados = [
        {
            nombre: "Disponible",
            descripcion: "Puedes hablar conmigo sin problema.",
            color: "bg-mute-disponible"
        },
        {
            nombre: "Estudiando",
            descripcion: "Interrumpeme solo si es importante.",
            color: "bg-mute-estudiando"
        },
        {
            nombre: "No molestar",
            descripcion: "Necesito estar completamente concentrado.",
            color: "bg-mute-dnd"
        }
    ]

    return(

        <main className="mx-auto max-w-6xl px-4 md:px-8">

            {/* Presentacion del producto */}

            <section
                id="producto"
                className="grid grid-cols-1 items-center gap-8 py-12 md:grid-cols-2 md:py-seccion"
            >

                <div>

                    <p className="inline-flex rounded-full border border-borde bg-superficie px-4 py-2 text-xs font-bold uppercase tracking-widest">
                        MUTE / Modelo 01
                    </p>

                    <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                        Menos ruido.
                        <br />
                        Más foco.
                    </h1>

                    <p className="mt-4 text-lg text-secundario">
                        MUTE es un pequeño dispositivo de escritorio
                        que indica a los demás cuándo pueden
                        interrumpirte.
                    </p>

                    <a
                        href="#estados"
                        className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-mute-marca px-6 py-3 font-bold text-mute-oscuro transition hover:bg-mute-marca-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mute-oscuro dark:focus-visible:outline-mute-marca"
                    >
                        Descubre MUTE
                    </a>

                    <p className="mt-4 text-sm text-secundario">
                        Tres estados. Sin aplicaciones. Sin distracciones.
                    </p>

                </div>

                {/* Representacion visual del dispositivo */}

                <div className="flex flex-col items-center justify-center gap-6 rounded-panel border border-borde bg-escenario p-6 md:p-8">

                    <div className="w-full max-w-xs rounded-panel border-2 border-mute-metal bg-mute-carcasa p-4 shadow-xl motion-safe:animate-entrada">

                        {/* Pantalla del dispositivo */}

                        <div className="rounded-xl border border-mute-metal bg-mute-pantalla p-4 text-center md:p-6">

                            <div className="flex items-center justify-between gap-2">

                                <p className="text-xs tracking-widest text-mute-texto-pantalla">
                                    STATUS
                                </p>

                                <div
                                    aria-hidden="true"
                                    className="size-3 rounded-full bg-mute-luz"
                                ></div>

                            </div>

                            <p className="mt-8 font-display text-4xl font-bold tracking-tight text-mute-luz">
                                FOCUS
                            </p>

                            <p className="mt-2 text-xs tracking-widest text-mute-texto-pantalla">
                                DO NOT DISTURB
                            </p>

                            <div
                                aria-hidden="true"
                                className="mt-8 grid grid-cols-3 gap-2"
                            >

                                <div className="h-1 rounded-full bg-mute-disponible/20"></div>

                                <div className="h-1 rounded-full bg-mute-estudiando/20"></div>

                                <div className="h-1 rounded-full bg-mute-dnd"></div>

                            </div>

                        </div>

                        {/* Parte inferior de la carcasa */}

                        <div className="mt-4 flex items-center justify-between">

                            <p className="font-display text-sm font-bold text-mute-texto-pantalla">
                                MUTE.
                            </p>

                            <div className="size-5 rounded-full border border-mute-metal bg-mute-pantalla"></div>

                        </div>

                    </div>

                    <div className="flex w-full items-center justify-between gap-2 text-xs font-medium text-secundario">

                        <p>MODELO 01</p>

                        <p>DESK SERIES</p>

                    </div>

                </div>

            </section>

            {/* Estados del dispositivo */}

            <section id="estados" className="py-seccion">

                <p className="text-center text-xs font-bold uppercase tracking-widest text-secundario">
                    Una señal es suficiente
                </p>

                <h2 className="mt-3 text-center font-display text-3xl font-bold tracking-tight md:text-4xl">
                    Tres estados. Cero distracciones.
                </h2>

                <p className="mt-3 text-center text-secundario">
                    Comunica tu disponibilidad sin decir una palabra.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

                    {estados.map((estado, indice) => (

                        <article
                            key={estado.nombre}
                            className="rounded-panel border border-borde bg-superficie p-6 shadow-sm transition hover:shadow-lg md:last:col-span-2 lg:last:col-span-1"
                        >

                            <div className="flex items-center justify-between">

                                <div
                                    aria-hidden="true"
                                    className={`size-4 rounded-full ${estado.color}`}
                                ></div>

                                <p className="font-display text-sm text-secundario">
                                    0{indice + 1}
                                </p>

                            </div>

                            <h3 className="mt-6 font-display text-xl font-bold">
                                {estado.nombre}
                            </h3>

                            <p className="mt-2 text-secundario">
                                {estado.descripcion}
                            </p>

                        </article>

                    ))}

                </div>

            </section>

            {/* Precio del producto */}

            <section
                id="precio"
                className="mb-12 mt-8 flex flex-col items-center justify-between gap-6 rounded-panel bg-mute-marca p-8 text-mute-oscuro md:flex-row md:p-12"
            >

                <div>

                    <p className="mb-3 text-xs font-bold uppercase tracking-widest">
                        MUTE / Modelo 01
                    </p>

                    <h2 className="font-display text-3xl font-bold">
                        Tu tiempo merece respeto.
                    </h2>

                    <p className="mt-2">
                        Recupera el control de tu concentración.
                    </p>

                </div>

                <div>

                    <p className="font-display text-4xl font-bold">
                        19,99 €
                    </p>

                    <p className="mt-2 text-sm">
                        Precio de lanzamiento ficticio
                    </p>

                </div>

            </section>

        </main>

    )
}