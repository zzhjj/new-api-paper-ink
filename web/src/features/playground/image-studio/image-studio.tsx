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
import { ImagePlus } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { ComboboxInput } from '@/components/ui/combobox-input'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { Textarea } from '@/components/ui/textarea'
import { fetchActiveChatKey } from '@/features/chat/hooks/use-active-chat-key'

import type { ModelOption } from '../types'
import {
  generateImages,
  imageSizes,
  MAX_IMAGES,
  type StudioImage,
} from './generation'
import { ImageResults } from './image-results'

export function ImageStudio(props: { models: ModelOption[] }) {
  const { t } = useTranslation()
  const [model, setModel] = useState('')
  const [prompt, setPrompt] = useState('')
  const [size, setSize] = useState('')
  const [n, setCount] = useState(1)
  const [images, setImages] = useState<StudioImage[]>([])
  const [pending, setPending] = useState(false)
  const [errorCode, setErrorCode] = useState('')
  const request = useRef<AbortController | null>(null)
  useEffect(() => () => request.current?.abort(), [])

  const sizes = imageSizes(model)
  const countLimit = model.trim() === 'dall-e-3' ? 1 : MAX_IMAGES
  const ready = Boolean(model.trim() && prompt.trim() && !pending)
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!ready || request.current) return
    const controller = new AbortController()
    request.current = controller
    setPending(true)
    setErrorCode('')
    try {
      const results = await generateImages(
        { model, prompt, size, n },
        fetchActiveChatKey,
        controller.signal
      )
      if (!controller.signal.aborted) setImages(results)
    } catch (error) {
      if (!controller.signal.aborted)
        setErrorCode(
          error instanceof Error ? error.message || 'failed' : 'failed'
        )
    } finally {
      request.current = null
      if (!controller.signal.aborted) setPending(false)
    }
  }

  function errorMessage() {
    switch (errorCode) {
      case 'key':
        return t('Check that you have an enabled API key.')
      case 'denied':
        return t('The API key cannot use this model. Check its permissions.')
      case 'empty':
        return t('The response contained no displayable images.')
      default:
        return t(
          'Image generation failed. Check the model and your quota before trying again.'
        )
    }
  }

  return (
    <div className='mx-auto grid w-full max-w-6xl gap-6 px-4 py-5 sm:px-6 lg:grid-cols-[minmax(0,23rem)_minmax(0,1fr)] lg:gap-8'>
      <form className='min-w-0 space-y-5' onSubmit={submit}>
        <header className='space-y-1'>
          <h1 className='text-xl font-semibold tracking-tight'>
            {t('Image studio')}
          </h1>
          <p className='text-muted-foreground text-sm'>
            {t(
              'Generation uses your first enabled API key and may incur charges.'
            )}
          </p>
        </header>
        <div className='grid gap-2'>
          <Label htmlFor='studio-model'>{t('Model')}</Label>
          <ComboboxInput
            id='studio-model'
            value={model}
            options={props.models}
            allowCustomValue
            disabled={pending}
            placeholder={t('Choose or enter an image model')}
            onValueChange={(value) => {
              setModel(value)
              if (!imageSizes(value).includes(size)) setSize('')
              if (value.trim() === 'dall-e-3') setCount(1)
            }}
          />
        </div>
        <div className='grid gap-2'>
          <Label htmlFor='studio-prompt'>{t('Prompt')}</Label>
          <Textarea
            id='studio-prompt'
            className='min-h-32 resize-y'
            required
            value={prompt}
            disabled={pending}
            placeholder={t('Describe the image you want to create.')}
            onChange={(event) => setPrompt(event.target.value)}
          />
        </div>
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
          <div className='grid min-w-0 content-start gap-2'>
            <Label htmlFor='studio-size'>{t('Image size')}</Label>
            <NativeSelect
              className='w-full'
              id='studio-size'
              value={size}
              disabled={pending}
              onChange={(event) => setSize(event.target.value)}
            >
              <NativeSelectOption value=''>{t('Default')}</NativeSelectOption>
              {sizes.map((value) => (
                <NativeSelectOption key={value} value={value}>
                  {value.replace('x', ' × ')}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
          <div className='grid min-w-0 content-start gap-2'>
            <Label htmlFor='studio-count'>
              {t('Number of images to generate')}
            </Label>
            <NativeSelect
              className='w-full'
              id='studio-count'
              value={n}
              disabled={pending || countLimit === 1}
              onChange={(event) => setCount(Number(event.target.value))}
            >
              {Array.from({ length: countLimit }, (_, i) => (
                <NativeSelectOption key={i} value={i + 1}>
                  {i + 1}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
        </div>
        {errorCode && (
          <p role='alert' className='text-destructive text-sm'>
            {errorMessage()}
          </p>
        )}
        <Button
          type='submit'
          size='lg'
          className='w-full sm:w-auto'
          disabled={!ready}
        >
          <ImagePlus aria-hidden='true' />
          {pending ? t('Generating...') : t('Generate images')}
        </Button>
      </form>
      <ImageResults images={images} pending={pending} />
    </div>
  )
}
