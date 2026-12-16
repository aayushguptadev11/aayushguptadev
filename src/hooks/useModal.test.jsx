import { fireEvent, render } from '@testing-library/react'
import { useRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { useModalA11y, useScrollLock } from './useModal'

const Dialog = ({ label, isOpen, onClose }) => {
  const ref = useRef(null)
  useModalA11y({ isOpen, onClose, contentRef: ref })
  return (
    <div ref={ref} role="dialog" aria-label={label}>
      <button type="button">ok</button>
    </div>
  )
}

const ScrollLock = ({ isOpen }) => {
  useScrollLock(isOpen)
  return null
}

describe('useScrollLock', () => {
  it('restores the saved scroll position instantly so a pending smooth scroll is not cancelled', () => {
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 640 })
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})

    const { rerender } = render(<ScrollLock isOpen />)
    rerender(<ScrollLock isOpen={false} />)

    expect(scrollTo).toHaveBeenLastCalledWith({ top: 640, behavior: 'instant' })

    scrollTo.mockRestore()
  })
})

describe('useModalA11y', () => {
  it('closes only the topmost dialog when Escape is pressed', () => {
    const onCloseFirst = vi.fn()
    const onCloseSecond = vi.fn()

    render(
      <>
        <Dialog label="first" isOpen onClose={onCloseFirst} />
        <Dialog label="second" isOpen onClose={onCloseSecond} />
      </>
    )

    fireEvent.keyDown(document, { key: 'Escape' })

    expect(onCloseSecond).toHaveBeenCalledTimes(1)
    expect(onCloseFirst).not.toHaveBeenCalled()
  })
})
