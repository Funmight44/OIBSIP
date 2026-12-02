
import assert from 'node:assert/strict'
import test from 'node:test'

import { validateTemperature } from './validation.js'
import { convertTemperature, UNITS } from './temperatureConverter.js'

const cases = [
  {
    unit: 'celsius',
    below: '-300',
    absoluteZero: '-273.15',
    above: '-273.14',
    message:
      'Temperature cannot be below absolute zero (-273.15°C). Please enter a valid temperature.',

    absoluteZeroConverted: {
      celsius: '-273.15',
      fahrenheit: '-459.67',
      kelvin: '0.00',
    },

    aboveConverted: {
      celsius: '-273.14',
      fahrenheit: '-459.65',
      kelvin: '0.01',
    },
  },

  {
    unit: 'fahrenheit',
    below: '-500',
    absoluteZero: '-459.67',
    above: '-459.66',
    message:
      'Temperature cannot be below absolute zero (-459.67°F). Please enter a valid temperature.',

    absoluteZeroConverted: {
      celsius: '-273.15',
      fahrenheit: '-459.67',
      kelvin: '0.00',
    },

    aboveConverted: {
      celsius: '-273.14',
      fahrenheit: '-459.66',
      kelvin: '0.01',
    },
  },

  {
    unit: 'kelvin',
    below: '-5',
    absoluteZero: '0',
    above: '0.01',
    message:
      'Temperature cannot be below absolute zero (0 K). Please enter a valid temperature.',

    absoluteZeroConverted: {
      celsius: '-273.15',
      fahrenheit: '-459.67',
      kelvin: '0.00',
    },

    aboveConverted: {
      celsius: '-273.14',
      fahrenheit: '-459.65',
      kelvin: '0.01',
    },
  },
]

for (const {
  unit,
  below,
  absoluteZero,
  above,
  message,
  absoluteZeroConverted,
  aboveConverted,
} of cases) {
  test(`${unit} rejects temperatures below absolute zero`, () => {
    assert.equal(validateTemperature(below, unit), message)
  })

  test(`${unit} accepts exactly absolute zero`, () => {
    assert.equal(validateTemperature(absoluteZero, unit), '')

    const results = convertTemperature(Number(absoluteZero), unit)

    for (const [resultUnit, expected] of Object.entries(
      absoluteZeroConverted
    )) {
      assert.equal(
        results[resultUnit].toFixed(2),
        expected,
        `${unit} to ${resultUnit} conversion at absolute zero`
      )
    }
  })

  test(`${unit} accepts and correctly converts temperatures above absolute zero`, () => {
    assert.equal(validateTemperature(above, unit), '')

    const results = convertTemperature(Number(above), unit)

    for (const [resultUnit, expected] of Object.entries(aboveConverted)) {
      assert.equal(
        results[resultUnit].toFixed(2),
        expected,
        `${unit} to ${resultUnit} conversion above absolute zero`
      )
    }
  })

  test(`${unit} rejects empty and non-numeric inputs`, () => {
    assert.equal(
      validateTemperature('', unit),
      'Please enter a temperature value.'
    )

    assert.equal(
      validateTemperature('not a number', unit),
      'Please enter a valid numeric temperature.'
    )
  })
}

test('very large finite temperatures remain valid', () => {
  for (const unit of Object.keys(UNITS)) {
    assert.equal(validateTemperature(String(Number.MAX_VALUE), unit), '')
  }
})

test('non-finite temperatures are rejected', () => {
  for (const unit of Object.keys(UNITS)) {
    assert.equal(
      validateTemperature('1e309', unit),
      'Please enter a valid numeric temperature.'
    )
  }
})
