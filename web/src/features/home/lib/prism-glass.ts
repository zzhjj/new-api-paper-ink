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

/* Delegated pointer tracking for liquid prism glass cards:
 * - sets local --prism-light-at coordinates for chromatic caustic & rim glow
 * - sets subtle 3D perspective tilt (--prism-rx, --prism-ry)
 * - triggers chromatic ripple on pointerdown
 * - cleans up cleanly on pointerleave, reduced-motion changes, or unmount. */
export function bindPrismGlass(root: HTMLElement | null): (() => void) | void {
  if (!root || !window.matchMedia) return

  const motion = window.matchMedia(
    '(prefers-reduced-motion: no-preference) and (any-hover: hover) and (any-pointer: fine)'
  )
  let pane: HTMLElement | null = null
  let frame: number | undefined
  let clientX = 0
  let clientY = 0

  const clear = () => {
    if (frame !== undefined) cancelAnimationFrame(frame)
    frame = undefined
    pane?.removeAttribute('data-prism-lit')
    pane?.removeAttribute('data-prism-pressed')
    pane?.style.removeProperty('--prism-light-at')
    pane?.style.removeProperty('--prism-rx')
    pane?.style.removeProperty('--prism-ry')
    pane = null
  }

  const paint = () => {
    frame = undefined
    if (!pane) return
    const bounds = pane.getBoundingClientRect()
    const x = Math.round(clientX - bounds.left)
    const y = Math.round(clientY - bounds.top)
    pane.style.setProperty('--prism-light-at', `${x}px ${y}px`)

    if (bounds.width > 0 && bounds.height > 0) {
      const nx = (clientX - bounds.left) / bounds.width - 0.5
      const ny = (clientY - bounds.top) / bounds.height - 0.5
      const maxTilt = pane.classList.contains('prism-visual-frame') ? 3.2 : 4.8
      const rx = (-ny * maxTilt).toFixed(2)
      const ry = (nx * maxTilt).toFixed(2)
      pane.style.setProperty('--prism-rx', `${rx}deg`)
      pane.style.setProperty('--prism-ry', `${ry}deg`)
    }

    pane.setAttribute('data-prism-lit', '')
  }

  const track = (event: PointerEvent) => {
    const target = event.target
    if (event.pointerType === 'touch' || !(target instanceof Element)) {
      clear()
      return
    }
    const next = target.closest<HTMLElement>('.prism-glass')
    if (next !== pane) clear()
    pane = next
    if (!pane) return
    clientX = event.clientX
    clientY = event.clientY
    frame ??= requestAnimationFrame(paint)
  }

  const press = (event: PointerEvent) => {
    const target = event.target
    if (!(target instanceof Element)) return
    if (event.button !== 0 || event.pointerType === 'touch') return
    const hit = target.closest<HTMLElement>('.prism-glass')
    if (!hit) return
    if (hit !== pane) clear()
    pane = hit
    const bounds = hit.getBoundingClientRect()
    const x = Math.round(event.clientX - bounds.left)
    const y = Math.round(event.clientY - bounds.top)
    hit.style.setProperty('--prism-light-at', `${x}px ${y}px`)
    hit.setAttribute('data-prism-pressed', '')
  }

  const release = () => {
    pane?.removeAttribute('data-prism-pressed')
  }

  const leave = (event: PointerEvent) => {
    if (
      !(event.relatedTarget instanceof Node) ||
      !pane?.contains(event.relatedTarget)
    )
      clear()
  }

  const stop = () => {
    root.removeEventListener('pointerover', track)
    root.removeEventListener('pointermove', track)
    root.removeEventListener('pointerdown', press)
    root.removeEventListener('pointerup', release)
    root.removeEventListener('pointerout', leave)
    root.removeEventListener('pointercancel', clear)
    clear()
  }

  const sync = () => {
    stop()
    if (!motion.matches) return
    root.addEventListener('pointerover', track, { passive: true })
    root.addEventListener('pointermove', track, { passive: true })
    root.addEventListener('pointerdown', press, { passive: true })
    root.addEventListener('pointerup', release, { passive: true })
    root.addEventListener('pointerout', leave, { passive: true })
    root.addEventListener('pointercancel', clear, { passive: true })
  }

  sync()
  motion.addEventListener('change', sync)
  return () => {
    motion.removeEventListener('change', sync)
    stop()
  }
}
