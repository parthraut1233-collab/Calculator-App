import { useState } from 'react'
import './App.css'

function App() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState(null)
  const [operation, setOperation] = useState(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  const inputDigit = (digit) => {
    if (waitingForOperand) {
      setDisplay(String(digit))
      setWaitingForOperand(false)
    } else {
      setDisplay(display === '0' ? String(digit) : display + digit)
    }
  }

  const inputDot = () => {
    if (waitingForOperand) {
      setDisplay('0.')
      setWaitingForOperand(false)
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.')
    }
  }

  const clear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
  }

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const currentValue = previousValue || 0
      const newValue = calculate(currentValue, inputValue, operation)

      setDisplay(String(newValue))
      setPreviousValue(newValue)
    }

    setWaitingForOperand(true)
    setOperation(nextOperation)
  }

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue
      case '-':
        return firstValue - secondValue
      case '*':
        return firstValue * secondValue
      case '/':
        return firstValue / secondValue
      case '=':
        return secondValue
      default:
        return secondValue
    }
  }

  const scientificOperation = (op) => {
    const inputValue = parseFloat(display)
    let result

    switch (op) {
      case 'sin':
        result = Math.sin(inputValue * Math.PI / 180) // assuming degrees
        break
      case 'cos':
        result = Math.cos(inputValue * Math.PI / 180)
        break
      case 'tan':
        result = Math.tan(inputValue * Math.PI / 180)
        break
      case 'log':
        result = Math.log10(inputValue)
        break
      case 'ln':
        result = Math.log(inputValue)
        break
      case 'sqrt':
        result = Math.sqrt(inputValue)
        break
      case 'square':
        result = inputValue * inputValue
        break
      case 'pi':
        result = Math.PI
        break
      case 'e':
        result = Math.E
        break
      default:
        return
    }

    setDisplay(String(result))
    setWaitingForOperand(true)
  }

  return (
    <div className="calculator">
      <div className="display">{display}</div>
      <div className="keypad">
        <button onClick={() => clear()}>C</button>
        <button onClick={() => scientificOperation('sin')}>sin</button>
        <button onClick={() => scientificOperation('cos')}>cos</button>
        <button onClick={() => scientificOperation('tan')}>tan</button>
        <button onClick={() => scientificOperation('log')}>log</button>
        <button onClick={() => scientificOperation('ln')}>ln</button>
        <button onClick={() => scientificOperation('sqrt')}>√</button>
        <button onClick={() => scientificOperation('square')}>x²</button>
        <button onClick={() => inputDigit(7)}>7</button>
        <button onClick={() => inputDigit(8)}>8</button>
        <button onClick={() => inputDigit(9)}>9</button>
        <button onClick={() => performOperation('/')}>/</button>
        <button onClick={() => inputDigit(4)}>4</button>
        <button onClick={() => inputDigit(5)}>5</button>
        <button onClick={() => inputDigit(6)}>6</button>
        <button onClick={() => performOperation('*')}>*</button>
        <button onClick={() => inputDigit(1)}>1</button>
        <button onClick={() => inputDigit(2)}>2</button>
        <button onClick={() => inputDigit(3)}>3</button>
        <button onClick={() => performOperation('-')}>-</button>
        <button onClick={() => inputDigit(0)}>0</button>
        <button onClick={() => inputDot()}>.</button>
        <button onClick={() => performOperation('=')}>=</button>
        <button onClick={() => performOperation('+')}>+</button>
        <button onClick={() => scientificOperation('pi')}>π</button>
        <button onClick={() => scientificOperation('e')}>e</button>
      </div>
    </div>
  )
}

export default App
