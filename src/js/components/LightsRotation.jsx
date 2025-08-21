import React from 'react'
import ReactDOM from 'react-dom/client'
import { useState } from "react";

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../../styles/index.css'


function LightsRotation({ activeLight, setActiveLight, showFourthLight }) {
    const totalLights = showFourthLight ? 4 : 3;

    const handleNextLight = () => {
        setActiveLight((valueOfState) => {
            if (valueOfState === null || valueOfState === totalLights) return 1;
            return valueOfState + 1;
        });
    };
    return (
        <button onClick={handleNextLight}>
            Rotación de luces
        </button>
    );
}

export default LightsRotation;