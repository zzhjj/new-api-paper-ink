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
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { render, screen, within } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'

import { STATUS_QUERY_KEY } from '@/lib/status-query'
import { useSystemConfigStore } from '@/stores/system-config-store'

import { Footer } from '../components/footer'

afterEach(() => {
  useSystemConfigStore.setState(useSystemConfigStore.getInitialState())
  localStorage.clear()
})

it.each(['', '<p>Custom operator footer</p>'])(
  'preserves the exact upstream legal notice and link with footer HTML %j',
  async (footerHtml) => {
    useSystemConfigStore.getState().setConfig({ footerHtml })
    const client = new QueryClient({
      defaultOptions: { queries: { staleTime: Infinity, retry: false } },
    })
    client.setQueryData(STATUS_QUERY_KEY, {})
    const router = createRouter({
      routeTree: createRootRoute({ component: Footer }),
      history: createMemoryHistory({ initialEntries: ['/'] }),
    })
    render(
      <QueryClientProvider client={client}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    )
    const footer = await screen.findByRole('contentinfo')
    expect(
      within(footer).getByText(
        'Frontend design and development by New API contributors.'
      )
    ).toBeVisible()
    const upstreamLink = within(footer)
      .getAllByRole('link', { name: 'New API' })
      .find(
        (link) =>
          link.getAttribute('href') === 'https://github.com/QuantumNous/new-api'
      )
    expect(upstreamLink).toBeVisible()
    client.clear()
  }
)
