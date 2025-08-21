import React from 'react'
import ReactDOM from 'react-dom/client'
import { useState } from "react";

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../../styles/index.css'

// components
import AddLight from './AddLight'
import LightsRotation from './LightsRotation';

function Lights({ activeLight, setActiveLight }) {
    const [showFourthLight, setShowFourthLight] = useState(false);

    return (
        <div className="container everythingContainer">
            <div className="row">
                <div className="buttonsContainer">
                    <button onClick={() => setShowFourthLight(true)}>
                        Añadir cuarta luz
                    </button>
                    <LightsRotation activeLight={activeLight} setActiveLight={setActiveLight} showFourthLight={showFourthLight} />
                </div>
                <div className="trafficLight">
                    <div className={"firstLight" + (activeLight === 1 ? " on" : "")}
                        onClick={() => setActiveLight(activeLight === 1 ? null : 1)}>
                    </div>
                    <div className={"secondLight" + (activeLight === 2 ? " on" : "")}
                        onClick={() => setActiveLight(activeLight === 2 ? null : 2)}>
                    </div>
                    <div className={"thirdLight" + (activeLight === 3 ? " on" : "")}
                        onClick={() => setActiveLight(activeLight === 3 ? null : 3)}>
                    </div>
                    {showFourthLight ? (
                        <AddLight activeLight={activeLight} setActiveLight={setActiveLight} />
                    ) : null}

                </div>
            </div>
        </div >
    )
}

export default Lights;