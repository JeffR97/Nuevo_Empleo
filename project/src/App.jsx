//Se usa jsx como lenguaje
// import { useState } from 'react'
import './App.css'

function App() {

  return (
    <>
    <header>
      <div className="logo.container">
        <img className="logo-r" src="../public/Empleo_logo.png" alt="logo-r" />
       </div>
    
    </header>
    <nav className='navegacion'>
      <div className='containerUsuario'>
        <p>Usuario</p>
      </div>
    </nav>
    <div id='containerEmpleos'>
      <div className='cartaEmpleo'>
        Taquillero/a Logístico de eventos
        <button>...</button>
        <br></br>
        4.2 - Staffing de Colombia
        <br></br>
        Bogotá
        <br></br>
        1.500.000 mensual
        <br></br>
        8 minutos

      </div>
    </div>

    </>
  )
}

export default App
