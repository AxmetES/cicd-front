/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react'

const MONTHS = [
  'Январь',
  'Февраль',
  'Март',
  'Апрель',
  'Май',
  'Июнь',
  'Июль',
  'Август',
  'Сентябрь',
  'Октябрь',
  'Ноябрь',
  'Декабрь',
]

const PRESENT_LABEL = 'настоящее время'
const MIN_YEAR = 1990
const MAX_YEAR = new Date().getFullYear() + 1

function years() {
  const list = []
  for (let y = MAX_YEAR; y >= MIN_YEAR; y--) list.push(y)
  return list
}

const YEARS = years()

function parsePart(part) {
  const trimmed = part.trim()
  const match = trimmed.match(/^([А-Яа-яё]+)\s+(\d{4})$/)
  if (!match) return null
  const monthIndex = MONTHS.indexOf(match[1][0].toUpperCase() + match[1].slice(1).toLowerCase())
  if (monthIndex === -1) return null
  const year = Number(match[2])
  if (year < MIN_YEAR || year > MAX_YEAR) return null
  return { month: monthIndex, year }
}

function parsePeriod(value) {
  if (!value || typeof value !== 'string') {
    return { startMonth: '', startYear: '', endMonth: '', endYear: '', current: false }
  }
  const parts = value.split('—').map((p) => p.trim())
  if (parts.length !== 2) {
    return { startMonth: '', startYear: '', endMonth: '', endYear: '', current: false }
  }
  const start = parsePart(parts[0])
  if (!start) {
    return { startMonth: '', startYear: '', endMonth: '', endYear: '', current: false }
  }
  if (parts[1].toLowerCase() === PRESENT_LABEL) {
    return { startMonth: start.month, startYear: start.year, endMonth: '', endYear: '', current: true }
  }
  const end = parsePart(parts[1])
  if (!end) {
    return { startMonth: start.month, startYear: start.year, endMonth: '', endYear: '', current: false }
  }
  return { startMonth: start.month, startYear: start.year, endMonth: end.month, endYear: end.year, current: false }
}

function formatPeriod({ startMonth, startYear, endMonth, endYear, current }) {
  const startValid = startMonth !== '' && startYear !== ''
  if (!startValid) return ''
  const startStr = `${MONTHS[startMonth]} ${startYear}`
  if (current) return `${startStr} — ${PRESENT_LABEL}`
  const endValid = endMonth !== '' && endYear !== ''
  if (!endValid) return startStr
  return `${startStr} — ${MONTHS[endMonth]} ${endYear}`
}

function PeriodPicker({ value, onChange }) {
  const [state, setState] = useState(() => parsePeriod(value))
  const lastEmittedRef = useRef(value)

  // Re-sync from the parent only when `value` changed for a reason other than
  // our own emit (e.g. the parent reset the field, or loaded a new item).
  // Selecting a partial period (only a month, say) legitimately emits an
  // empty/partial string — resyncing on that would wipe the in-progress
  // selection right back to blank.
  useEffect(() => {
    if (value !== lastEmittedRef.current) {
      setState(parsePeriod(value))
      lastEmittedRef.current = value
    }
  }, [value])

  function handleChange(field, raw) {
    setState((prev) => {
      const next = { ...prev, [field]: field === 'current' ? raw : raw === '' ? '' : Number(raw) }
      const formatted = formatPeriod(next)
      lastEmittedRef.current = formatted
      onChange(formatted)
      return next
    })
  }

  return (
    <div className="period-picker">
      <div className="period-picker-group">
        <span className="period-picker-label">Начало</span>
        <div className="period-picker-selects">
          <select
            value={state.startMonth}
            onChange={(e) => handleChange('startMonth', e.target.value)}
          >
            <option value="">Месяц</option>
            {MONTHS.map((m, i) => (
              <option key={m} value={i}>
                {m}
              </option>
            ))}
          </select>
          <select value={state.startYear} onChange={(e) => handleChange('startYear', e.target.value)}>
            <option value="">Год</option>
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      <span className="period-picker-dash">—</span>

      <div className="period-picker-group">
        <span className="period-picker-label">Окончание</span>
        <div className="period-picker-selects">
          <select
            value={state.endMonth}
            disabled={state.current}
            onChange={(e) => handleChange('endMonth', e.target.value)}
          >
            <option value="">Месяц</option>
            {MONTHS.map((m, i) => (
              <option key={m} value={i}>
                {m}
              </option>
            ))}
          </select>
          <select
            value={state.endYear}
            disabled={state.current}
            onChange={(e) => handleChange('endYear', e.target.value)}
          >
            <option value="">Год</option>
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
        <label className="period-picker-current">
          <input
            type="checkbox"
            checked={state.current}
            onChange={(e) => handleChange('current', e.target.checked)}
          />
          По настоящее время
        </label>
      </div>
    </div>
  )
}

export default PeriodPicker
