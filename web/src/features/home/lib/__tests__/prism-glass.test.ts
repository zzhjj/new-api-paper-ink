/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { fireEvent } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

import { bindPrismGlass } from '../prism-glass'

let cleanup: (() => void) | void
let pane: HTMLElement
let root: HTMLElement
let media: MediaQueryList

beforeEach(() => {
  vi.useFakeTimers()
  media = Object.assign(new EventTarget(), {
    matches: true,
    media: '',
    onchange: null,
    addListener() {},
    removeListener() {},
  })
  vi.spyOn(window, 'matchMedia').mockReturnValue(media)
  root = document.createElement('main')
  pane = document.createElement('a')
  pane.className = 'prism-glass'
  pane.append(document.createElement('span'))
  root.append(pane)
  vi.spyOn(pane, 'getBoundingClientRect').mockReturnValue(
    new DOMRect(100, 40, 200, 120)
  )
  cleanup = bindPrismGlass(root)
})

afterEach(() => {
  cleanup?.()
  vi.useRealTimers()
})

it('lights only the pointed pane at the latest local coordinates and applies 3D tilt', () => {
  fireEvent.pointerMove(pane.firstElementChild!, {
    pointerType: 'mouse',
    clientX: 115,
    clientY: 55,
  })
  fireEvent.pointerMove(pane, {
    pointerType: 'mouse',
    clientX: 152,
    clientY: 114,
  })
  vi.runAllTimers()
  expect(pane.style.getPropertyValue('--prism-light-at')).toBe('52px 74px')
  expect(pane.style.getPropertyValue('--prism-rx')).not.toBe('')
  expect(pane.style.getPropertyValue('--prism-ry')).not.toBe('')
  expect(root.style.length).toBe(0)
  fireEvent.pointerDown(pane, {
    pointerType: 'mouse',
    clientX: 140,
    clientY: 80,
  })
  expect(pane).toHaveAttribute('data-prism-pressed')
  fireEvent.pointerUp(pane, { pointerType: 'mouse' })
  expect(pane).not.toHaveAttribute('data-prism-pressed')
  fireEvent.pointerOut(pane, { relatedTarget: root })
  expect(pane.style.getPropertyValue('--prism-light-at')).toBe('')
  expect(pane.style.getPropertyValue('--prism-rx')).toBe('')
})

it('keeps tracking off during touch and after the motion preference changes', () => {
  fireEvent.pointerMove(pane, { pointerType: 'touch' })
  vi.runAllTimers()
  expect(pane).not.toHaveAttribute('data-prism-lit')
  fireEvent.pointerMove(pane, { pointerType: 'mouse' })
  Object.defineProperty(media, 'matches', { value: false })
  media.dispatchEvent(new Event('change'))
  fireEvent.pointerMove(pane, { pointerType: 'mouse' })
  vi.runAllTimers()
  expect(pane).not.toHaveAttribute('data-prism-lit')
})

it('cancels a pending highlight on unmount', () => {
  fireEvent.pointerMove(pane, { pointerType: 'mouse' })
  cleanup?.()
  cleanup = undefined
  vi.runAllTimers()
  expect(pane.style.length).toBe(0)
})
