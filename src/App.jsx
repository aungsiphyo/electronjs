import './App.css'

function App() {
  const sendPing = ()=>{
    window.electronAPI.ping();
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Electron + React ⚛️</h1>
      <button onClick={sendPing}>Send Ping to Electron</button>
    </div>
  )
}

export default App
