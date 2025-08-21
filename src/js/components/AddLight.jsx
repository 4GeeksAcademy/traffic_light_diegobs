import React from 'react'
import ReactDOM from 'react-dom/client'
import { useState } from "react";

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../../styles/index.css'

function AddLight({ activeLight, setActiveLight }) {

    return (
        <>
            <div
                className={"fourthLight" + (activeLight === 4 ? " on" : "")}
                onClick={() => setActiveLight(activeLight === 4 ? null : 4)}
            ></div>
        </>
    );
}

export default AddLight;