import { useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function App() {
  const [firstNumber, setFirstNumber] = useState('')
  const [secondNumber, setSecondNumber] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const calculate = async (operation) => {
    setError('')
    setResult(null)
    
    const a = parseFloat(firstNumber)
    const b = parseFloat(secondNumber)
    
    if (isNaN(a) || isNaN(b)) {
      setError('Please enter valid numbers')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/api/${operation}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ a, b }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'An error occurred')
      } else {
        setResult(data.result)
      }
    } catch (err) {
      setError('Failed to connect to the API. Make sure the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  const clear = () => {
    setFirstNumber('')
    setSecondNumber('')
    setResult(null)
    setError('')
  }

  return (
    <div className="app">
      <div className="calculator">
        <h1>Calculator</h1>
        
        <div className="input-group">
          <input
            type="number"
            placeholder="First number"
            value={firstNumber}
            onChange={(e) => setFirstNumber(e.target.value)}
            disabled={loading}
          />
          <input
            type="number"
            placeholder="Second number"
            value={secondNumber}
            onChange={(e) => setSecondNumber(e.target.value)}
            disabled={loading}
          />
        </div>

        <div className="button-grid">
          <button 
            onClick={() => calculate('add')} 
            disabled={loading}
            className="operation-btn add"
          >
            +
          </button>
          <button 
            onClick={() => calculate('subtract')} 
            disabled={loading}
            className="operation-btn subtract"
          >
            −
          </button>
          <button 
            onClick={() => calculate('multiply')} 
            disabled={loading}
            className="operation-btn multiply"
          >
            ×
          </button>
          <button 
            onClick={() => calculate('divide')} 
            disabled={loading}
            className="operation-btn divide"
          >
            ÷
          </button>
        </div>

        <button onClick={clear} className="clear-btn" disabled={loading}>
          Clear
        </button>

        {loading && <div className="loading">Calculating...</div>}
        
        {result !== null && !error && (
          <div className="result">
            <strong>Result:</strong> {result}
          </div>
        )}
        
        {error && <div className="error">{error}</div>}

        <div className="api-info">
          Connected to: {API_URL}
        </div>
      </div>
    </div>
  )
}

export default App
