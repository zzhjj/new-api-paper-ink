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

import { PrismGatewayVisual } from '../prism-gateway-visual'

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
    <section className='prism-hero prism-width' aria-labelledby='prism-hero-title'>
      <div className='prism-hero-grid'>
        <div className='prism-hero-head'>
          <div className='prism-badge'>
            <span className='prism-badge-dot' aria-hidden='true' />
            <span>{t('AI Application Infrastructure Foundation')}</span>
          </div>
          <h1 id='prism-hero-title' className='prism-title'>
            {t('One gateway.')}{' '}
            <span className='prism-title-accent'>{t('Many models.')}</span>
          </h1>
        </div>

        <figure className='prism-hero-visual'>
          <div className='prism-visual-frame prism-glass'>
            <PrismGatewayVisual />
            <figcaption className='prism-visual-meta'>
              <span className='inline-flex items-center gap-1.5'>
                <span className='bg-success inline-block size-1.5 rounded-full' />
                Unified Routing Active
              </span>
              <span>OpenAI · Claude · Gemini · 50+</span>
            </figcaption>
          </div>
        </figure>

        <div className='prism-hero-lead'>
          <p className='text-muted-foreground max-w-[46ch] text-[0.98rem] leading-relaxed'>
            {t(
              'Access a vast selection of models via a standard, unified API protocol. Power AI applications, manage digital assets, and connect the Future.'
            )}
          </p>
          <div className='mt-7 flex flex-wrap items-center gap-3'>
            <Button
              size='lg'
              className='h-11 rounded-full px-6 font-medium shadow-sm'
              render={
                <Link to={props.isAuthenticated ? '/dashboard' : '/sign-up'} />
              }
            >
              {props.isAuthenticated ? t('Go to Dashboard') : t('Get Started')}
              <ArrowRight className='size-4' aria-hidden='true' />
            </Button>
            {!props.isAuthenticated && (
              <Button
                size='lg'
                variant='outline'
                className='bg-card/75 h-11 rounded-full px-5 font-medium backdrop-blur-xl'
                render={<Link to='/pricing' />}
              >
                {t('View Pricing')}
              </Button>
            )}
            <Button
              size='lg'
              variant='ghost'
              className='text-muted-foreground hover:text-foreground h-11 rounded-full px-4'
              render={docsLink}
            >
              <BookOpen className='size-4' aria-hidden='true' />
              {t('Docs')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
