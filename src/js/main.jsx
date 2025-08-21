import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
import ControlLightStates from './components/ControlLightStates';
import Lights from './components/Lights';
import AddLight from './components/Lights';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ControlLightStates />
  </React.StrictMode>,
)
