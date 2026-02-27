import { useState } from 'react'

export default function Calculator() {
  const [display, setDisplay] = useState('0')
  const [prev, setPrev] = useState(null)
  const [op, setOp] = useState(null)
  const [resetOnNext, setResetOnNext] = useState(false)

  const handleNumber = (num) => {
    if (resetOnNext) {
      setDisplay(num)
      setResetOnNext(false)
    } else {
      setDisplay(display === '0' ? num : display + num)
    }
  }

  const handleDecimal = () => {
    if (resetOnNext) { setDisplay('0.'); setResetOnNext(false); return }
    if (!display.includes('.')) setDisplay(display + '.')
  }

  const handleOperator = (operator) => {
    setPrev(parseFloat(display))
    setOp(operator)
    setResetOnNext(true)
  }

  const handleEquals = () => {
    if (op === null || prev === null) return
    const curr = parseFloat(display)
    const results = { '+': prev + curr, '-': prev - curr, '×': prev * curr, '÷': curr !== 0 ? prev / curr : 'Error' }
    setDisplay(String(parseFloat(results[op].toFixed(10))))
    setPrev(null); setOp(null); setResetOnNext(true)
  }

  const handleClear = () => { setDisplay('0'); setPrev(null); setOp(null); setResetOnNext(false) }
  const handleToggleSign = () => setDisplay(String(parseFloat(display) * -1))
  const handlePercent = () => setDisplay(String(parseFloat(display) / 100))

  const btn = (label, action, style) => ({ label, action, style })
  const numStyle = 'bg-white border border-slate-200 text-slate-900 hover:bg-slate-50'
  const opStyle = 'bg-slate-800 text-white hover:bg-slate-700'
  const fnStyle = 'bg-slate-200 text-slate-700 hover:bg-slate-300'

  const buttons = [
    btn('C', handleClear, fnStyle),
    btn('+/−', handleToggleSign, fnStyle),
    btn('%', handlePercent, fnStyle),
    btn('÷', () => handleOperator('÷'), opStyle),
    btn('7', () => handleNumber('7'), numStyle),
    btn('8', () => handleNumber('8'), numStyle),
    btn('9', () => handleNumber('9'), numStyle),
    btn('×', () => handleOperator('×'), opStyle),
    btn('4', () => handleNumber('4'), numStyle),
    btn('5', () => handleNumber('5'), numStyle),
    btn('6', () => handleNumber('6'), numStyle),
    btn('−', () => handleOperator('-'), opStyle),
    btn('1', () => handleNumber('1'), numStyle),
    btn('2', () => handleNumber('2'), numStyle),
    btn('3', () => handleNumber('3'), numStyle),
    btn('+', () => handleOperator('+'), opStyle),
  ]

  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
      <div className="mb-3 rounded-xl bg-slate-900 px-4 py-4 text-right">
        <p className="truncate text-3xl font-light tracking-tight text-white">{display}</p>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {buttons.map(({ label, action, style }) => (
          <button key={label} onClick={action} className={`rounded-xl py-4 text-sm font-medium transition-colors ${style}`}>
            {label}
          </button>
        ))}
        <button onClick={() => handleNumber('0')} className={`col-span-2 rounded-xl py-4 text-left pl-5 text-sm font-medium transition-colors ${numStyle}`}>0</button>
        <button onClick={handleDecimal} className={`rounded-xl py-4 text-sm font-medium transition-colors ${numStyle}`}>.</button>
        <button onClick={handleEquals} className={`rounded-xl py-4 text-sm font-medium transition-colors ${opStyle}`}>=</button>
      </div>
    </div>
  )
}
