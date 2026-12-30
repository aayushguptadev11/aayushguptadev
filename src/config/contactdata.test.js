// Test: contact config exports CONTACT_PAGE
import { test, expect } from 'vitest'
import * as contact from '../config/contactdata.js'

test('contact config exports CONTACT_PAGE', () => {
  expect(contact.CONTACT_PAGE).toBeDefined()
  expect(contact.CONTACT_PAGE.heading).toBe('Let\'s')
  expect(contact.CONTACT_PAGE.form).toBeDefined()
  expect(contact.CONTACT_PAGE.form.labels.firstName).toBe('First Name')
  expect(contact.CONTACT_PAGE.success.title).toBe('Message Received!')
})

test('contact subtitle has no space before the question mark', () => {
  expect(contact.CONTACT_PAGE.subtitle).not.toContain(' ?')
})