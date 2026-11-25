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
import { describe, expect, it, vi } from 'vitest'

import { generateImages, readImageResults } from '../generation'

const png =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aMZkAAAAASUVORK5CYII='
const form = { model: ' alias ', prompt: ' Ink on paper ', n: 1, size: '' }

describe('image generation relay', () => {
  it('sends the relay key once, without dashboard cookies, redirects or default overrides', async () => {
    const post = vi.fn<typeof fetch>().mockResolvedValue(
      Response.json({
        created: 1,
        data: [{ b64_json: png, revised_prompt: 'Inked lines' }],
      })
    )
    const signal = new AbortController().signal
    const results = await generateImages(
      form,
      async () => 'sk-fixture',
      signal,
      post
    )
    expect(post.mock.calls).toEqual([
      [
        '/v1/images/generations',
        {
          method: 'POST',
          credentials: 'omit',
          redirect: 'error',
          mode: 'same-origin',
          cache: 'no-store',
          headers: {
            Authorization: 'Bearer sk-fixture',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'alias',
            prompt: 'Ink on paper',
            n: 1,
          }),
          signal,
        },
      ],
    ])
    expect(results).toEqual([
      { src: `data:image/png;base64,${png}`, revisedPrompt: 'Inked lines' },
    ])
  })

  it('sends the selected size and count without forcing a response format', async () => {
    const post = vi
      .fn<typeof fetch>()
      .mockResolvedValue(
        Response.json({ data: [{ url: 'https://cdn.example/image.png' }] })
      )
    await generateImages(
      { ...form, n: 2, size: '1536x1024' },
      async () => 'sk-fixture',
      new AbortController().signal,
      post
    )
    expect(JSON.parse(String(post.mock.calls[0]?.[1]?.body))).toEqual({
      model: 'alias',
      prompt: 'Ink on paper',
      size: '1536x1024',
      n: 2,
    })
  })

  it('never reveals a key or posts for invalid input', async () => {
    const key = vi.fn(),
      post = vi.fn()
    for (const input of [
      { ...form, prompt: ' ' },
      { ...form, model: '' },
      { ...form, n: 0 },
      { ...form, n: 1.5 },
      { ...form, n: 128 },
    ]) {
      await expect(
        generateImages(input, key, new AbortController().signal, post)
      ).rejects.toThrow('invalid')
    }
    expect(key).not.toHaveBeenCalled()
    expect(post).not.toHaveBeenCalled()
  })

  it('does not charge when the key lookup fails or the studio closes during lookup', async () => {
    const post = vi.fn(),
      controller = new AbortController()
    await expect(
      generateImages(
        form,
        async () => {
          throw Error('sensitive diagnostic')
        },
        controller.signal,
        post
      )
    ).rejects.toThrow('key')
    await expect(
      generateImages(
        form,
        async () => {
          controller.abort()
          return 'sk-fixture'
        },
        controller.signal,
        post
      )
    ).rejects.toThrow()
    expect(post).not.toHaveBeenCalled()
  })

  it('does not replay a rejected paid POST or expose arbitrary response text', async () => {
    const post = vi
      .fn<typeof fetch>()
      .mockResolvedValue(
        Response.json(
          { error: { message: 'private diagnostic' } },
          { status: 401 }
        )
      )
    await expect(
      generateImages(
        form,
        async () => 'sk-fixture',
        new AbortController().signal,
        post
      )
    ).rejects.toThrow('denied')
    expect(post).toHaveBeenCalledTimes(1)
  })
})

describe('untrusted image responses', () => {
  it('keeps usable images in order, and ignores invalid entries and non-text captions', () => {
    const remote = 'https://cdn.example/image?sig=test'
    expect(
      readImageResults({
        data: [
          null,
          { url: remote, revised_prompt: {} },
          { url: 'javascript:void(0)', b64_json: png },
        ],
      })
    ).toEqual([
      { src: remote, revisedPrompt: '' },
      { src: `data:image/png;base64,${png}`, revisedPrompt: '' },
    ])
  })

  it.each([
    null,
    {},
    { data: [] },
    {
      data: [
        { b64_json: 'PHN2Zz48L3N2Zz4=' },
        { b64_json: 'iVBORw0KGgo?bad!' },
      ],
    },
    ...[
      'javascript:alert(1)',
      'data:image/svg+xml,<svg/>',
      '//other.example/image',
      '/api/token',
      'http://cdn.example/a',
      'https://user:pw@cdn.example/a',
    ].map((url) => ({ data: [{ url }] })),
  ])('rejects a response with no safe preview', (response) => {
    expect(() => readImageResults(response)).toThrow('empty')
  })
})
