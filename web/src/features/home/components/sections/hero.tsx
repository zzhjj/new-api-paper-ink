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
import { Link } from '@tanstack/react-router'
import { ArrowRight, BookOpen } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { useStatus } from '@/hooks/use-status'

interface HeroProps {
  isAuthenticated?: boolean
}

export function Hero(props: HeroProps) {
  const { t } = useTranslation()
  const { status } = useStatus()
  const docsUrl =
    (status?.docs_link as string | undefined) || 'https://docs.newapi.pro'
  const docsLink = docsUrl.startsWith('http') ? (
    <a href={docsUrl} target='_blank' rel='noopener noreferrer' />
  ) : (
    <Link to={docsUrl} />
  )

  return (
    <section className='folio-cover folio-width' aria-labelledby='folio-title'>
      <div className='folio-masthead'>
        <div className='flex items-center gap-3'>
          <span className='folio-seal' aria-hidden='true' lang='zh-Hans'>纸墨</span>
          <span className='folio-imprint' lang='zh-Hans'>山水刊</span>
          <i className='folio-mast-en' lang='en'>The Shanshui Journal</i>
        </div>
        <div className='folio-issue'>
          <span lang='zh-Hans'>New API 编辑部</span>
          <b>VOL. 01 <span aria-hidden='true'>/</span> Nº 001</b>
        </div>
      </div>
      <div className='folio-spread'>
        <div className='folio-head'>
          <p className='folio-kicker'><span aria-hidden='true'>01</span> {t('AI Application Infrastructure Foundation')}</p>
          <h1 id='folio-title' className='folio-title'>
            {t('One gateway.')}{' '}
            <em>{t('Many models.')}</em>
          </h1>
        </div>
        <figure className='folio-plate'>
          <div className='folio-mat'>
            <img src='/ink-folio.svg' width={800} height={500} fetchPriority='high' alt='江上归舟 · River Folio' />
          </div>
          <figcaption>
            <span className='folio-catalog'>PL. 01 <span aria-hidden='true'>/</span> 山水</span>
            <span className='folio-art-title'><span lang='zh-Hans'>江上归舟</span> <i lang='en'>River Folio</i></span>
          </figcaption>
        </figure>
        <div className='folio-lead'>
          <p>{t('Access a vast selection of models via a standard, unified API protocol. Power AI applications, manage digital assets, and connect the Future.')}</p>
          <div className='folio-actions'>
            <Button className='folio-primary' render={<Link to={props.isAuthenticated ? '/dashboard' : '/sign-up'} />}>
              {props.isAuthenticated ? t('Go to Dashboard') : t('Get Started')}
              <ArrowRight aria-hidden='true' />
            </Button>
            {!props.isAuthenticated && (
              <Button variant='outline' render={<Link to='/pricing' />}>{t('View Pricing')}</Button>
            )}
            <Button variant='link' render={docsLink}><BookOpen aria-hidden='true' />{t('Docs')}</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
