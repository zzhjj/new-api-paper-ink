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
export type ImageForm = {
  model: string
  prompt: string
  size: string
  n: number
}

export type StudioImage = { src: string; revisedPrompt: string }
export const MAX_IMAGES = 4
const MAX_BASE64_LENGTH = 24 * 1024 * 1024

export function imageSizes(model: string): readonly string[] {
  switch (model.trim()) {
    case 'dall-e':
    case 'dall-e-2':
      return ['256x256', '512x512', '1024x1024']
    case 'dall-e-3':
      return ['1024x1024', '1024x1792', '1792x1024']
    default:
      return ['1024x1024', '1024x1536', '1536x1024']
  }
}

function rasterSource(value: unknown): string | undefined {
  if (
    typeof value !== 'string' ||
    value.length < 16 ||
    value.length > MAX_BASE64_LENGTH ||
    value.length % 4 !== 0
  )
    return
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(value)) return
  // The relay's b64_json has no media type. Only construct data URLs for
  // recognized raster signatures; never trust a provider-supplied MIME type.
  const header = atob(value.slice(0, 16))
  let mime: string
  if (header.startsWith('\x89PNG\r\n\x1a\n')) mime = 'image/png'
  else if (header.startsWith('\xff\xd8\xff')) mime = 'image/jpeg'
  else if (header.startsWith('RIFF') && header.slice(8, 12) === 'WEBP')
    mime = 'image/webp'
  else return
  return `data:${mime};base64,${value}`
}

function httpsSource(value: unknown): string | undefined {
  if (
    typeof value !== 'string' ||
    value.length > 16384 ||
    !/^https:\/\//i.test(value) ||
    /[\s\\]/.test(value)
  )
    return
  try {
    const url = new URL(value)
    if (url.hostname && !url.username && !url.password) return url.href
  } catch {
    /* Invalid absolute URL. */
  }
}

export function readImageResults(body: unknown): StudioImage[] {
  const images: StudioImage[] = []
  if (
    body &&
    typeof body === 'object' &&
    'data' in body &&
    Array.isArray(body.data)
  ) {
    for (const item of body.data.slice(0, MAX_IMAGES)) {
      if (!item || typeof item !== 'object') continue
      const src = rasterSource(item.b64_json) ?? httpsSource(item.url)
      if (src)
        images.push({
          src,
          revisedPrompt:
            typeof item.revised_prompt === 'string' ? item.revised_prompt : '',
        })
    }
  }
  if (!images.length) throw new Error('empty')
  return images
}

export async function generateImages(
  form: ImageForm,
  getKey: () => Promise<string>,
  signal: AbortSignal,
  request: typeof fetch = fetch
): Promise<StudioImage[]> {
  const model = form.model.trim()
  const prompt = form.prompt.trim()
  const { size, n } = form
  if (
    !model ||
    !prompt ||
    !Number.isInteger(n) ||
    n < 1 ||
    n > MAX_IMAGES ||
    (model === 'dall-e-3' && n !== 1) ||
    (size && !imageSizes(model).includes(size))
  )
    throw new Error('invalid')
  signal.throwIfAborted()
  let key: string
  try {
    key = await getKey()
    if (!key) throw new Error('key')
  } catch {
    throw new Error('key')
  }
  signal.throwIfAborted()
  // The dashboard client substitutes its session bearer and may replay on 401.
  // This TokenAuth relay call must use only the relay key and never be replayed.
  const response = await request('/v1/images/generations', {
    method: 'POST',
    credentials: 'omit',
    mode: 'same-origin',
    redirect: 'error',
    cache: 'no-store',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ model, prompt, n, ...(size && { size }) }),
    signal,
  })
  if (response.status === 401 || response.status === 403)
    throw new Error('denied')
  if (!response.ok) throw new Error('failed')
  return readImageResults(await response.json())
}
