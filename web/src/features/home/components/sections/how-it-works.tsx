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
import { Settings, Zap, BarChart3 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AnimateInView } from '@/components/animate-in-view'

export function HowItWorks() {
  const { t } = useTranslation()

  const steps = [
    {
      num: '01',
      title: t('Configure'),
      desc: t(
        'Add your API keys, set up channels and configure access permissions'
      ),
      icon: <Settings className='size-5' strokeWidth={1.7} />,
    },
    {
      num: '02',
      title: t('Connect'),
      desc: t(
        'Connect through OpenAI, Claude, Gemini, and other compatible API routes'
      ),
      icon: <Zap className='size-5' strokeWidth={1.7} />,
    },
    {
      num: '03',
      title: t('Monitor'),
      desc: t('Track usage, costs and performance with real-time analytics'),
      icon: <BarChart3 className='size-5' strokeWidth={1.7} />,
    },
  ]

  return (
    <section className='border-border/60 relative z-10 border-t px-4 py-14 sm:px-6 md:py-22'>
      <div className='prism-width'>
        <AnimateInView className='mb-10 md:mb-12'>
          <span className='prism-kicker'>{t('How It Works')}</span>
          <h2 className='mt-3.5 text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl'>
            {t('Three steps to get started')}
          </h2>
        </AnimateInView>

        <div className='relative grid gap-6 md:grid-cols-3 md:gap-8'>
          <div
            aria-hidden='true'
            className='border-border/80 pointer-events-none absolute top-9 right-[16%] left-[16%] hidden border-t border-dashed md:block'
          />
          {steps.map((step, i) => (
            <AnimateInView
              key={step.num}
              delay={i * 120}
              animation='fade-up'
              className='bg-card border-border/80 relative flex flex-col items-center rounded-2xl border p-7 text-center shadow-xs'
            >
              <div className='relative mb-5'>
                <div className='border-primary/20 bg-primary/10 text-primary flex size-14 items-center justify-center rounded-2xl border'>
                  {step.icon}
                </div>
                <span className='bg-primary text-primary-foreground absolute -top-2 -right-2 flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 font-mono text-[11px] font-bold shadow-xs'>
                  {step.num}
                </span>
              </div>
              <h3 className='mb-2 text-base font-semibold tracking-tight'>
                {step.title}
              </h3>
              <p className='text-muted-foreground max-w-[260px] text-sm leading-relaxed'>
                {step.desc}
              </p>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  )
}
