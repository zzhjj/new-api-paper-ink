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
import { describe, expect, it } from 'vitest'

import { formatResponseTime, getResponseTimeConfig } from '../channel-utils'

describe('channel probe latency in milliseconds', () => {
  it.each([
    [1, 'success'], [500, 'success'], [501, 'info'], [1000, 'info'],
    [1001, 'warning'], [2000, 'warning'], [2001, 'danger'], [6000, 'danger'],
  ] as const)('grades %d ms as %s', (ms, variant) => {
    expect(getResponseTimeConfig(ms).variant).toBe(variant)
  })

  it.each([0, -1, NaN, Infinity])('does not grade a missing measurement', (ms) => {
    expect(getResponseTimeConfig(ms).variant).toBe('neutral')
    expect(formatResponseTime(ms)).toBe('Not tested')
  })
})
