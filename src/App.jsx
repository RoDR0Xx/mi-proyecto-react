import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1 style={{ color: 'blue' }}>Bienvenido a mi proyecto React</h1>
      <button onClick={() => setCount((count) => count + 1)}>
        Contador: {count}
      </button>
      <p>
        El contador es: {count}
      </p>
      <p>
        <button onClick={() => setCount(0)}>Reiniciar contador</button>
      </p>
      <p>
        <a href="https://vite.dev" target="_blank">
          Vite
        </a>
      </p>
      <p>
        <a href="https://react.dev" target="_blank">
          React
        </a>
      </p>
      <p>
        <img src={viteLogo} className="logo" alt="Vite logo" />
      </p>
      <p>
        <img src={reactLogo} className="logo react" alt="React logo" />
      </p>
    </>
  )
}

export default App
