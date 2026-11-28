import { useState } from 'react'
import Cabecera from './components/Cabecera'
import Contenido from './components/Contenido'
import Pie from './components/Pie'

export default function AppMute(){

    const [oscuro, setOscuro] = useState(false)

    function cambiarTema(){
        setOscuro(!oscuro)
    }

    return(
        <div className={oscuro ? "dark" : ""}>

            <div className="min-h-screen bg-mute-claro text-mute-oscuro dark:bg-mute-oscuro dark:text-mute-claro">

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