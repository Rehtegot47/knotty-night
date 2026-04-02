import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  return (
    <div className="app">
      <header>
        <h1>🌙 Knotty Night</h1>
        <p>Welcome! Your React + Vite app is ready.</p>
      </header>
      <main>
        <button onClick={() => setCount((c) => c + 1)}>Clicks: {count}</button>
      </main>
      <footer>
        <small>MIT License · {new Date().getFullYear()}</small>
      </footer>
    </div>
  )
}
