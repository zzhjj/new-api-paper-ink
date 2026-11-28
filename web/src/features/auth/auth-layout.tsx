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
import { useTranslation } from 'react-i18next'

import { Skeleton } from '@/components/ui/skeleton'
import { useSystemConfig } from '@/hooks/use-system-config'

type AuthLayoutProps = {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  const { t } = useTranslation()
  const { systemName, logo, loading } = useSystemConfig()

  return (
    <div className='bg-background relative grid min-h-svh max-w-none overflow-hidden'>
      {/* Subtle architectural dot grid + glacier ambient glow */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 opacity-50 dark:opacity-25'
        style={{
          backgroundImage:
            'radial-gradient(color-mix(in oklch, var(--foreground) 14%, transparent) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -top-40 left-1/2 h-[28rem] w-[48rem] -translate-x-1/2 rounded-full blur-3xl'
        style={{
          background:
            'radial-gradient(circle, color-mix(in oklch, var(--foreground) 7%, transparent) 0%, transparent 70%)',
        }}
      />

      <Link
        to='/'
        className='border-border/70 bg-card/80 hover:bg-card absolute top-4 left-4 z-10 flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 shadow-xs backdrop-blur-md transition-all sm:top-7 sm:left-7'
      >
        <div className='relative h-6 w-6'>
          {loading ? (
            <Skeleton className='absolute inset-0 rounded-full' />
          ) : (
            <img
              src={logo}
              alt={t('Logo')}
              className='h-6 w-6 rounded-md object-cover'
            />
          )}
        </div>
        {loading ? (
          <Skeleton className='h-5 w-20' />
        ) : (
          <span className='text-sm font-semibold tracking-tight'>
            {systemName}
          </span>
        )}
      </Link>

      <div className='relative z-10 container flex items-center pt-20 sm:pt-0'>
        <div className='mx-auto flex w-full flex-col justify-center space-y-2 px-4 py-8 sm:w-[460px] sm:p-8'>
          {children}
        </div>
      </div>
    </div>
  )
}
