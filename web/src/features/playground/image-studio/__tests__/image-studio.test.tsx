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
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'

import { fetchActiveChatKey } from '@/features/chat/hooks/use-active-chat-key'

import { ImageStudio } from '../image-studio'

vi.mock('@/features/chat/hooks/use-active-chat-key', () => ({
  fetchActiveChatKey: vi.fn(),
}))
afterEach(() => {
  vi.unstubAllGlobals()
})

it('requires an explicit valid submission, locks pending work and displays a safe preview', async () => {
  let finish!: (response: Response) => void
  const post = vi.fn(
    () =>
      new Promise<Response>((resolve) => {
        finish = resolve
      })
  )
  vi.stubGlobal('fetch', post)
  vi.mocked(fetchActiveChatKey).mockResolvedValue('sk-fixture')
  render(<ImageStudio models={[]} />)
  const submit = screen.getByRole('button', { name: 'Generate images' })
  expect(submit).toBeDisabled()
  fireEvent.change(screen.getByLabelText('Model'), {
    target: { value: 'custom-image' },
  })
  fireEvent.change(screen.getByLabelText('Prompt'), {
    target: { value: 'Paper crane' },
  })
  expect(fetchActiveChatKey).not.toHaveBeenCalled()
  expect(post).not.toHaveBeenCalled()
  await act(async () => {
    fireEvent.click(submit)
    fireEvent.click(submit)
  })
  expect(submit).toBeDisabled()
  expect(post).toHaveBeenCalledTimes(1)
  await act(async () =>
    finish(
      Response.json({
        data: [
          {
            url: 'https://images.example/crane.png',
            revised_prompt: 'Folded paper',
          },
        ],
      })
    )
  )
  const image = await screen.findByRole('img', { name: 'Generated image 1' })
  expect(image).toHaveAttribute('referrerpolicy', 'no-referrer')
  expect(screen.getByText('Folded paper')).toBeInTheDocument()
  fireEvent.error(image)
  expect(screen.getByText('Image not available')).toBeInTheDocument()
  expect(submit).toBeEnabled()
})

it('shows an actionable error without displaying key lookup diagnostics or generating', async () => {
  const post = vi.fn()
  vi.stubGlobal('fetch', post)
  vi.mocked(fetchActiveChatKey).mockRejectedValue(
    new Error('secret diagnostic')
  )
  render(<ImageStudio models={[]} />)
  fireEvent.change(screen.getByLabelText('Model'), {
    target: { value: 'custom-image' },
  })
  fireEvent.change(screen.getByLabelText('Prompt'), {
    target: { value: 'Paper crane' },
  })
  fireEvent.click(screen.getByRole('button', { name: 'Generate images' }))
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Check that you have an enabled API key.'
  )
  expect(screen.queryByText(/secret diagnostic/)).not.toBeInTheDocument()
  expect(post).not.toHaveBeenCalled()
})
