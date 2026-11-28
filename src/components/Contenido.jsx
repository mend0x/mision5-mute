export default function Contenido(){

    const estados = [
        {
            nombre: "Disponible",
            descripcion: "Puedes hablar conmigo sin problema.",
            color: "bg-green-500"
        },
        {
            nombre: "Estudiando",
            descripcion: "Interrúmpeme solo si es importante.",
            color: "bg-yellow-400"
        },
        {
            nombre: "No molestar",
            descripcion: "Necesito estar completamente concentrado.",
            color: "bg-red-500"
        }
    ]

    return(
        <main className="max-w-6xl mx-auto px-4 md:px-8">

            {/* Presentación del producto */}

            <section id="producto" className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 py-12 md:py-seccion">

                <div>
                    <p className="text-sm font-bold uppercase tracking-widest">
                        Diseñado para concentrarte
                    </p>

                    <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                        Menos ruido.
                        <br />
                        Más foco.
                    </h1>

                    <p className="text-lg mt-4">
                        MUTE es un pequeño dispositivo de escritorio
                        que indica a los demás cuándo pueden
                        interrumpirte.
                    </p>

                    <a href="#estados" className="inline-flex min-h-11 items-center mt-6 rounded-lg bg-mute-marca px-6 py-3 font-bold text-mute-oscuro hover:bg-lime-400 transition focus-visible:ring-2 focus-visible:ring-mute-oscuro dark:focus-visible:ring-mute-marca">
                        Descubre MUTE
                    </a>
                </div>

                {/* Representación visual del dispositivo */}

                <div className="flex items-center justify-center rounded-panel bg-mute-marca/20 dark:bg-mute-panel-oscuro p-8">

                    <div className="w-full max-w-xs rounded-panel bg-mute-oscuro p-6 shadow-xl motion-safe:animate-entrada">

                        <div className="rounded-xl bg-black p-6 text-center">
                            <div className="mx-auto mb-4 size-3 rounded-full bg-lime-400"></div>

                            <p className="text-3xl font-bold text-lime-400">
                                FOCUS
                            </p>

                            <p className="mt-2 text-xs tracking-widest text-gray-400">
                                DO NOT DISTURB
                            </p>
                        </div>

                        <p className="mt-4 text-center text-sm font-bold text-white">
                            MUTE.
                        </p>

                    </div>

                </div>

            </section>

            {/* Estados del dispositivo */}

            <section id="estados" className="py-seccion">

                <h2 className="text-center text-3xl font-bold">
                    Tres estados. Cero distracciones.
                </h2>

                <p className="mt-3 text-center">
                    Comunica tu disponibilidad sin decir una palabra.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

                    {estados.map((estado) => (
                        <article
                            key={estado.nombre}
                            className="rounded-panel border border-mute-borde dark:border-mute-borde-oscuro bg-mute-panel dark:bg-mute-panel-oscuro p-6 shadow-sm hover:shadow-lg transition"
                        >
                            <div className={`size-4 rounded-full ${estado.color}`}></div>

                            <h3 className="mt-4 text-xl font-bold">
                                {estado.nombre}
                            </h3>

                            <p className="mt-2">
                                {estado.descripcion}
                            </p>

                        </article>
                    ))}

                </div>

            </section>

            {/* Precio del producto */}

            <section id="precio" className="flex flex-col md:flex-row items-center justify-between gap-6 bg-mute-marca text-mute-oscuro rounded-panel p-8 md:p-12 mb-12 mt-8">

                <div>
                    <h2 className="text-3xl font-bold">
                        Tu tiempo merece respeto.
                    </h2>

                    <p className="mt-2">
                        Recupera el control de tu concentración.
                    </p>
                </div>

                <div>
                    <p className="text-4xl font-black">
                        19,99 €
                    </p>

                    <p className="mt-2 text-sm">
                        Precio de lanzamiento
                    </p>
                </div>

            </section>

        </main>
    )
}