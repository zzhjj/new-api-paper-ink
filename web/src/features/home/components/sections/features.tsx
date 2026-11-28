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
import {
  Zap,
  Shield,
  Globe,
  Code,
  Gauge,
  DollarSign,
  Users,
  HeartHandshake,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AnimateInView } from '@/components/animate-in-view'

interface FeaturesProps {
  className?: string
}

export function Features(_props: FeaturesProps) {
  const { t } = useTranslation()

  const features = [
    {
      id: 'fast',
      title: t('Lightning Fast'),
      desc: t(
        'Optimized network architecture ensures millisecond response times'
      ),
      span: 'md:col-span-2',
      icon: <Zap className='text-primary size-4' />,
      visual: (
        <div className='mt-5 grid grid-cols-3 gap-2'>
          {['OpenAI', 'Claude', 'Gemini', 'DeepSeek', 'Qwen', 'Llama'].map(
            (name) => (
              <div
                key={name}
                className='border-border/70 bg-muted/40 text-foreground/80 hover:border-primary/40 hover:bg-primary/5 hover:text-primary flex items-center justify-center rounded-xl border px-3 py-2 text-xs font-medium transition-all duration-200'
              >
                {name}
              </div>
            )
          )}
        </div>
      ),
    },
    {
      id: 'secure',
      title: t('Secure & Reliable'),
      desc: t(
        'Enterprise-grade security with comprehensive permission management'
      ),
      span: 'md:col-span-1',
      icon: <Shield className='text-primary size-4' />,
      visual: (
        <div className='mt-5 flex items-center justify-center'>
          <div className='relative'>
            <div className='border-primary/20 bg-primary/8 flex size-16 items-center justify-center rounded-2xl border'>
              <Shield className='text-primary size-7' strokeWidth={1.6} />
            </div>
            <div className='bg-success absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full shadow-xs'>
              <svg
                className='size-3 text-white'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
                strokeWidth={3}
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='m4.5 12.75 6 6 9-13.5'
                />
              </svg>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'global',
      title: t('Global Coverage'),
      desc: t('Multi-region deployment for stable global access'),
      span: 'md:col-span-1',
      icon: <Globe className='text-primary size-4' />,
      visual: (
        <div className='mt-5 space-y-2.5'>
          {[t('Load Balancing'), t('Rate Limiting'), t('Cost Tracking')].map(
            (step, i) => (
              <div key={step} className='flex items-center gap-2.5'>
                <div
                  className={`flex size-6 items-center justify-center rounded-full text-[10px] font-bold ${
                    i === 1
                      ? 'bg-primary text-primary-foreground shadow-xs'
                      : 'border-border bg-muted text-muted-foreground border'
                  }`}
                >
                  {i + 1}
                </div>
                <div className='bg-border/60 h-px flex-1' />
                <span className='text-muted-foreground text-xs font-medium'>
                  {step}
                </span>
              </div>
            )
          )}
        </div>
      ),
    },
    {
      id: 'developer',
      title: t('Developer Friendly'),
      desc: t('Compatible API routes for common AI application workflows'),
      span: 'md:col-span-2',
      icon: <Code className='text-primary size-4' />,
      visual: (
        <div className='mt-5 flex flex-wrap items-center gap-3'>
          <div className='flex -space-x-2'>
            {['API', 'SDK', 'CLI', 'Docs'].map((n) => (
              <div
                key={n}
                className='border-card bg-primary/10 text-primary flex size-9 items-center justify-center rounded-full border-2 font-mono text-[10px] font-bold'
              >
                {n}
              </div>
            ))}
          </div>
          <div className='text-muted-foreground flex items-center gap-1.5 text-xs font-medium'>
            <Code className='text-primary size-3.5' />
            {t('Multi-protocol Compatible')}
          </div>
        </div>
      ),
    },
  ]

  const additionalFeatures = [
    {
      icon: <Gauge className='size-5' strokeWidth={1.6} />,
      title: t('High Performance'),
      desc: t('Support for high concurrency with automatic load balancing'),
    },
    {
      icon: <DollarSign className='size-5' strokeWidth={1.6} />,
      title: t('Transparent Billing'),
      desc: t('Pay-as-you-go with real-time usage monitoring'),
    },
    {
      icon: <Users className='size-5' strokeWidth={1.6} />,
      title: t('Team Collaboration'),
      desc: t('Multi-user management with flexible permission allocation'),
    },
    {
      icon: <HeartHandshake className='size-5' strokeWidth={1.6} />,
      title: t('Open Source'),
      desc: t('Community driven, self-hosted, and extensible'),
    },
  ]

  return (
    <section className='relative z-10 px-4 py-14 sm:px-6 md:py-22'>
      <div className='prism-width'>
        <AnimateInView className='mb-10 md:mb-12'>
          <span className='prism-kicker'>{t('Core Features')}</span>
          <h2 className='mt-3.5 text-2xl leading-tight font-bold tracking-tight sm:text-3xl md:text-4xl'>
            {t('Built for developers,')}
            <br />
            <span className='text-muted-foreground font-semibold'>
              {t('designed for scale')}
            </span>
          </h2>
        </AnimateInView>

        {/* Airy Bento grid */}
        <div className='grid gap-4 md:grid-cols-3'>
          {features.map((f, i) => (
            <AnimateInView
              key={f.id}
              delay={i * 90}
              animation='scale-in'
              className={`bg-card border-border/80 hover:border-primary/35 group rounded-2xl border p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md md:p-7 ${f.span}`}
            >
              <div className='mb-3 flex items-center gap-3'>
                <span className='bg-primary/10 flex size-8 items-center justify-center rounded-xl'>
                  {f.icon}
                </span>
                <h3 className='text-base font-semibold tracking-tight'>
                  {f.title}
                </h3>
              </div>
              <p className='text-muted-foreground text-sm leading-relaxed'>
                {f.desc}
              </p>
              {f.visual}
            </AnimateInView>
          ))}
        </div>

        {/* Additional features row */}
        <div className='mt-12 grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8'>
          {additionalFeatures.map((f, i) => (
            <AnimateInView
              key={f.title}
              delay={i * 90}
              animation='fade-up'
              className='flex flex-col items-center text-center'
            >
              <div className='border-border/80 bg-card text-primary mb-3.5 flex size-12 items-center justify-center rounded-2xl border shadow-xs'>
                {f.icon}
              </div>
              <h3 className='mb-1.5 text-sm font-semibold'>{f.title}</h3>
              <p className='text-muted-foreground max-w-[210px] text-xs leading-relaxed'>
                {f.desc}
              </p>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  )
}
