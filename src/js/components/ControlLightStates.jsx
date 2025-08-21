import React from 'react'
import ReactDOM from 'react-dom/client'
import { useState } from "react";


//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../../styles/index.css'

// components
import Lights from './Lights';
import AddLight from './AddLight'
import LightsRotation from './LightsRotation';

// ESTA FUNCIÓN CREA Y PASA COMO PROPS LOS STATES QUE SE UTILIZAN PARA COMPROBAR LOS ESTADOS DE LAS LUCES 
function ControlLightStates() {
    const [activeLight, setActiveLight] = useState(null);  //AQUÍ SE DEFINEN Y SE EXPORTAN COMO PROPS EN EL RETURN

    //Este sería el div que iría en el return de Lights.jsx. si se hubieran guardado los states en el mismo archivo y no aparte, como se está haciendo ahora

    // <div className={"firstLight" + (activeLight === 1 ? " on" : "")}                 // Aquí está diciendo que si el state es === 1, añada " on" a la clase firstLight (llamando así a la clase "firstLight.on") si no,no hace nada
    //     onClick={() => { (activeLight === 1 ? setActiveLight(null) : setActiveLight(1)) }}>        // El onClick() dice si activeLight tiene estado 1, pásalo a null (para que se apague si ya está encendido), si no, ponle estado 1
    // </div>                                                                                                                               

    return (
        <>
            <Lights activeLight={activeLight} setActiveLight={setActiveLight} />
        </>
    )
}
export default ControlLightStates;