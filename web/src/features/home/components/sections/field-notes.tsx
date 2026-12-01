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
import { CherryStudio } from '@lobehub/icons'
import { ArrowUpRight, Ellipsis } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { HeroTerminalDemo } from '../hero-terminal-demo'

export function FieldNotes() {
  const { t } = useTranslation()
  return (
    <section
      className='prism-notes-grid prism-width'
      aria-labelledby='prism-notes-title'
    >
      <div className='min-w-0'>
        <span className='prism-kicker'>{t('Example')}</span>
        <h2
          id='prism-notes-title'
          className='mt-3.5 text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl'
        >
          {t('Request & Response')}
        </h2>

        <div className='mt-6 max-w-md'>
          <h3 className='text-sm font-semibold'>{t('Supported Applications')}</h3>
          <p className='text-muted-foreground mt-1.5 mb-4 text-sm leading-relaxed'>
            {t(
              'Supports one-click configuration and perfectly adapts to NewAPI multi-protocol configuration.'
            )}
          </p>

          <div className='flex flex-col gap-2.5'>
            <a
              href='https://cherry-ai.com'
              target='_blank'
              rel='noopener noreferrer'
              className='prism-app-card prism-glass group'
            >
              <span className='bg-muted flex size-8 shrink-0 items-center justify-center rounded-lg'>
                <CherryStudio.Color size={20} aria-hidden='true' />
              </span>
              <span>Cherry Studio</span>
              <ArrowUpRight
                className='text-muted-foreground group-hover:text-primary ms-auto size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5'
                aria-hidden='true'
              />
            </a>

            <a
              href='https://ccswitch.io'
              target='_blank'
              rel='noopener noreferrer'
              className='prism-app-card prism-glass group'
            >
              <span className='bg-primary/10 text-primary flex size-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold'>
                CC
              </span>
              <span>CC Switch</span>
              <ArrowUpRight
                className='text-muted-foreground group-hover:text-primary ms-auto size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5'
                aria-hidden='true'
              />
            </a>

            <div className='border-border/70 text-muted-foreground flex items-center gap-2.5 rounded-xl border border-dashed px-3.5 py-2.5 text-sm'>
              <Ellipsis size={18} aria-hidden='true' />
              <span>{t('More Apps')}</span>
            </div>
          </div>
        </div>
      </div>

      <HeroTerminalDemo className='max-w-none' />
    </section>
  )
}
