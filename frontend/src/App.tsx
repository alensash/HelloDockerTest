import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('Loading from C# backend...')
  const [error, setError] = useState('')

  useEffect(() => {
    // We use a relative URL because the frontend and backend share the same domain
    fetch('/api/hello')
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
        return res.text() // The C# endpoint returns plain text
      })
      .then(data => setMessage(data))
      .catch(err => {
        console.error('Fetch error:', err)
        setError('Could not connect to the C# backend.')
      })
  }, [])

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
      <h1>🚀 Full Stack Hello World!</h1>
      <p>If you see the message below, your React frontend is successfully talking to your C# backend.</p>
      
      <div style={{ 
        marginTop: '20px', 
        padding: '20px', 
        background: error ? '#ffe6e6' : '#e6ffe6', 
        border: `1px solid ${error ? '#ffcccc' : '#ccffcc'}`,
        borderRadius: '8px', 
        maxWidth: '400px', 
        margin: '20px auto' 
      }}>
        <h3>Message from Backend:</h3>
        <p style={{ fontSize: '1.2em', fontWeight: 'bold' }}>
          {error ? error : message}
        </p>
      </div>
    </div>
  )
}

export default App