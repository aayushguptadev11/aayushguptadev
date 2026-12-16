// Test: typing words config exports TYPING_WORDS array
import { test, expect } from 'vitest'
import * as typing from '../config/typingwords.js'

test('typing words config exports TYPING_WORDS array', () => {
  expect(typing.TYPING_WORDS).toBeDefined()
  expect(typing.TYPING_WORDS.length).toBe(3)
  expect(typing.TYPING_WORDS[0]).toBe('Web Developer')
})