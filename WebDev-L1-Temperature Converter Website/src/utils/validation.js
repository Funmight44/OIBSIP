import { UNITS } from './temperatureConverter.js'

export function validateTemperature(rawValue, unit) {
  if (!UNITS[unit]) return 'Please select a valid temperature unit.'
  if (rawValue.trim() === '') return 'Please enter a temperature value.'

  const value = Number(rawValue)
  if (!Number.isFinite(value)) return 'Please enter a valid numeric temperature.'
  if (value < UNITS[unit].absoluteZero) {
    const absoluteZero = unit === 'kelvin'
      ? '0 K'
      : `${UNITS[unit].absoluteZero}${UNITS[unit].symbol}`
    return `Temperature cannot be below absolute zero (${absoluteZero}). Please enter a valid temperature.`
  }
  return ''
}
