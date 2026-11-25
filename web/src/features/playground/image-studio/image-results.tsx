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
import { ImageIcon } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { EmptyState } from '@/components/empty-state'
import { LoadingState } from '@/components/loading-state'

import type { StudioImage } from './generation'

function Preview(props: { image: StudioImage; index: number }) {
  const { t } = useTranslation()
  const [failed, setFailed] = useState(false)
  return (
    <figure className='bg-card min-w-0 overflow-hidden rounded-lg border'>
      {failed ? (
        <p className='text-muted-foreground p-4'>{t('Image not available')}</p>
      ) : (
        <img
          className='mx-auto block h-auto max-h-[65svh] max-w-full object-contain'
          src={props.image.src}
          alt={t('Generated image {{index}}', { index: props.index + 1 })}
          referrerPolicy='no-referrer'
          loading='lazy'
          decoding='async'
          onError={() => setFailed(true)}
        />
      )}
      {props.image.revisedPrompt && (
        <figcaption className='text-muted-foreground border-t p-3 text-sm break-words whitespace-pre-wrap'>
          {props.image.revisedPrompt}
        </figcaption>
      )}
    </figure>
  )
}

export function ImageResults(props: {
  images: StudioImage[]
  pending: boolean
}) {
  const { t } = useTranslation()
  return (
    <section className='min-w-0 space-y-3' aria-label={t('Preview')}>
      <h2 className='text-base font-semibold'>{t('Preview')}</h2>
      <div aria-live='polite' aria-busy={props.pending}>
        {props.pending && <LoadingState message={t('Generating...')} />}
        {!props.pending && props.images.length === 0 && (
          <EmptyState
            icon={ImageIcon}
            bordered
            title={t('No images yet')}
            description={t('Your generated images will appear here.')}
          />
        )}
        {!props.pending && props.images.length > 0 && (
          <div className='grid gap-4'>
            {props.images.map((image, index) => (
              <Preview key={index} image={image} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
