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
import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { SectionPageLayout } from '../components/section-page-layout'

it('keeps the page title readable and allows wide action groups to wrap', () => {
  const title = 'Detailed request processing settings for this workspace'
  render(
    <SectionPageLayout stackActionsOnMobile>
      <SectionPageLayout.Title>{title}</SectionPageLayout.Title>
      <SectionPageLayout.Actions>
        <button>Refresh</button>
      </SectionPageLayout.Actions>
    </SectionPageLayout>
  )
  const heading = screen.getByRole('heading', { name: title, level: 1 })
  expect(heading).not.toHaveClass('truncate')
  expect(heading.parentElement).toHaveClass('max-sm:basis-full')
  expect(
    screen.getByRole('button', { name: 'Refresh' }).parentElement
  ).toHaveClass('max-w-full', 'flex-wrap')
})
