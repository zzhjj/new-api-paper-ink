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
    <section className='folio-notes folio-width' aria-labelledby='folio-notes-title'>
      <div className='min-w-0'>
        <p className='folio-kicker'><span aria-hidden='true'>A</span> {t('Example')}</p>
        <h2 id='folio-notes-title' className='folio-section-title'>{t('Request & Response')}</h2>
        <div className='folio-apps'>
          <h3>{t('Supported Applications')}</h3>
          <p>{t('Supports one-click configuration and perfectly adapts to NewAPI multi-protocol configuration.')}</p>
          <a href='https://cherry-ai.com' target='_blank' rel='noopener noreferrer'>
            <CherryStudio.Color size={21} aria-hidden='true' /> Cherry Studio <ArrowUpRight aria-hidden='true' />
          </a>
          <a href='https://ccswitch.io' target='_blank' rel='noopener noreferrer'>
            <span className='folio-monogram' aria-hidden='true'>CC</span> CC Switch <ArrowUpRight aria-hidden='true' />
          </a>
          <span className='folio-more'><Ellipsis size={18} aria-hidden='true' /> {t('More Apps')}</span>
        </div>
      </div>
      <HeroTerminalDemo className='folio-terminal' />
    </section>
  )
}
