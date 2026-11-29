import { useState } from 'react'
import Cabecera from './components/Cabecera'
import Contenido from './components/Contenido'
import Pie from './components/Pie'

export default function AppMute(){

    const [oscuro, setOscuro] = useState(() => {

        const temaGuardado = localStorage.getItem("mute-tema")

        if(temaGuardado !== null){
            return temaGuardado === "oscuro"
        }

        return window.matchMedia("(prefers-color-scheme: dark)").matches

    })

    function cambiarTema(){

        const nuevoTema = !oscuro

        setOscuro(nuevoTema)

        localStorage.setItem(
            "mute-tema",
            nuevoTema ? "oscuro" : "claro"
        )

    }

    return(

        <div className={oscuro ? "dark" : ""}>

            <div className="min-h-screen bg-fondo text-texto">

                <Cabecera
                    oscuro={oscuro}
                    cambiarTema={cambiarTema}
                />

                <Contenido />

                <Pie />

            </div>

        </div>

    )
}