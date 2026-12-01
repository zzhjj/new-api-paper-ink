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

/**
 * Theme-aware Liquid Prism Glass architectural gateway diagram.
 * Transparent substrate with chromatic prism gradients, orbital energy rings,
 * interactive hover nodes, and animated routing signal pulses.
 */
export function PrismGatewayVisual() {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 800 520'
      fill='none'
      role='img'
      aria-label='New API Prism Gateway Architecture'
      className='prism-gateway-svg block h-auto w-full rounded-[1.25rem]'
    >
      <defs>
        <pattern
          id='pg-dots'
          width='22'
          height='22'
          patternUnits='userSpaceOnUse'
        >
          <circle
            cx='2'
            cy='2'
            r='1'
            fill='currentColor'
            fillOpacity='0.14'
          />
        </pattern>
        <radialGradient id='pg-vignette' cx='50%' cy='50%' r='52%'>
          <stop offset='0%' stopColor='#57b49c' stopOpacity='0.22' />
          <stop offset='48%' stopColor='#8bcab4' stopOpacity='0.11' />
          <stop offset='100%' stopColor='#83c4b2' stopOpacity='0' />
        </radialGradient>
        <linearGradient id='pg-prism-beam' x1='0%' y1='0%' x2='100%' y2='0%'>
          <stop offset='0%' stopColor='#57b49c' stopOpacity='0.75' />
          <stop offset='50%' stopColor='#8bcab4' stopOpacity='0.95' />
          <stop offset='100%' stopColor='#83c4b2' stopOpacity='0.8' />
        </linearGradient>
        <linearGradient id='pg-core-grad' x1='0%' y1='0%' x2='100%' y2='100%'>
          <stop offset='0%' stopColor='#27715e' />
          <stop offset='52%' stopColor='#1c554f' />
          <stop offset='100%' stopColor='#182e38' />
        </linearGradient>
      </defs>

      {/* Transparent crystal canvas so background aurora shines through */}
      <rect width='800' height='520' rx='20' className='fill-background/25' />
      <rect width='800' height='520' rx='20' fill='url(#pg-dots)' />
      <circle cx='400' cy='260' r='255' fill='url(#pg-vignette)' />

      {/* Expanding hub breathing halo */}
      <circle
        cx='400'
        cy='260'
        r='98'
        stroke='url(#pg-prism-beam)'
        strokeWidth='1.75'
        className='pg-halo'
      />
      {/* Architectural orbital rings */}
      <circle
        cx='400'
        cy='260'
        r='122'
        stroke='url(#pg-prism-beam)'
        strokeOpacity='0.38'
        strokeDasharray='4 7'
        className='pg-orbit-outer'
      />
      <circle
        cx='400'
        cy='260'
        r='176'
        stroke='currentColor'
        strokeOpacity='0.11'
      />

      {/* Routing paths: Clients -> Core */}
      <path
        id='pg-path-in-1'
        d='M 192 178 C 255 178, 268 242, 326 254'
        stroke='url(#pg-prism-beam)'
        strokeOpacity='0.48'
        strokeWidth='1.75'
        strokeLinecap='round'
      />
      <path
        id='pg-path-in-2'
        d='M 192 260 L 326 260'
        stroke='url(#pg-prism-beam)'
        strokeOpacity='0.92'
        strokeWidth='2.4'
        strokeLinecap='round'
      />
      <path
        id='pg-path-in-3'
        d='M 192 342 C 255 342, 268 278, 326 266'
        stroke='url(#pg-prism-beam)'
        strokeOpacity='0.48'
        strokeWidth='1.75'
        strokeLinecap='round'
      />

      {/* Routing paths: Core -> Upstream Providers */}
      <path
        id='pg-path-out-1'
        d='M 474 246 C 534 238, 545 122, 604 122'
        stroke='url(#pg-prism-beam)'
        strokeOpacity='0.52'
        strokeWidth='1.75'
        strokeLinecap='round'
      />
      <path
        id='pg-path-out-2'
        d='M 474 255 C 532 252, 548 214, 604 214'
        stroke='url(#pg-prism-beam)'
        strokeOpacity='0.92'
        strokeWidth='2.2'
        strokeLinecap='round'
      />
      <path
        id='pg-path-out-3'
        d='M 474 265 C 532 268, 548 306, 604 306'
        stroke='url(#pg-prism-beam)'
        strokeOpacity='0.62'
        strokeWidth='1.9'
        strokeLinecap='round'
      />
      <path
        id='pg-path-out-4'
        d='M 474 274 C 534 282, 545 398, 604 398'
        stroke='url(#pg-prism-beam)'
        strokeOpacity='0.45'
        strokeWidth='1.75'
        strokeLinecap='round'
      />

      {/* Luminous signal pulses */}
      <circle cx='258' cy='260' r='4.2' fill='#57b49c' className='pg-pulse' />
      <circle cx='262' cy='218' r='3.6' fill='#8bcab4' className='pg-pulse' />
      <circle cx='540' cy='234' r='4' fill='#57b49c' className='pg-pulse' />
      <circle cx='544' cy='286' r='3.5' fill='#83c4b2' className='pg-pulse' />
      <circle cx='536' cy='182' r='3.2' fill='#65bb9f' className='pg-pulse' />

      {/* Left Client Nodes */}
      <g className='pg-node'>
        <rect
          x='44'
          y='148'
          width='148'
          height='60'
          rx='16'
          className='fill-card/75 stroke-border'
          strokeWidth='1.2'
        />
        <rect
          x='58'
          y='164'
          width='28'
          height='28'
          rx='9'
          className='fill-muted/80 stroke-border'
        />
        <path
          d='M68 174l-4 4 4 4M76 174l4 4-4 4'
          stroke='currentColor'
          strokeWidth='1.6'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <text
          x='96'
          y='175'
          fill='currentColor'
          fontSize='12.5'
          fontWeight='600'
        >
          SDK / Apps
        </text>
        <text
          x='96'
          y='191'
          className='fill-muted-foreground'
          fontFamily='ui-monospace, monospace'
          fontSize='10'
        >
          /v1/chat
        </text>
      </g>

      <g className='pg-node'>
        <rect
          x='44'
          y='230'
          width='148'
          height='60'
          rx='16'
          className='fill-card/85'
          stroke='url(#pg-prism-beam)'
          strokeWidth='1.5'
        />
        <rect
          x='58'
          y='246'
          width='28'
          height='28'
          rx='9'
          fill='url(#pg-core-grad)'
        />
        <path
          d='M67 260h10M72 255v10'
          stroke='#ffffff'
          strokeWidth='1.8'
          strokeLinecap='round'
        />
        <text
          x='96'
          y='257'
          fill='currentColor'
          fontSize='12.5'
          fontWeight='600'
        >
          AI Agents
        </text>
        <text
          x='96'
          y='273'
          className='fill-muted-foreground'
          fontFamily='ui-monospace, monospace'
          fontSize='10'
        >
          sk-•••• · SSE
        </text>
      </g>

      <g className='pg-node'>
        <rect
          x='44'
          y='312'
          width='148'
          height='60'
          rx='16'
          className='fill-card/75 stroke-border'
          strokeWidth='1.2'
        />
        <rect
          x='58'
          y='328'
          width='28'
          height='28'
          rx='9'
          className='fill-muted/80 stroke-border'
        />
        <circle cx='72' cy='342' r='4.5' stroke='currentColor' strokeWidth='1.6' />
        <text
          x='96'
          y='339'
          fill='currentColor'
          fontSize='12.5'
          fontWeight='600'
        >
          CLI / IDE
        </text>
        <text
          x='96'
          y='355'
          className='fill-muted-foreground'
          fontFamily='ui-monospace, monospace'
          fontSize='10'
        >
          /v1/responses
        </text>
      </g>

      {/* Central Liquid Prism Core Hub */}
      <g className='pg-node'>
        <rect
          x='326'
          y='182'
          width='148'
          height='156'
          rx='28'
          fill='url(#pg-core-grad)'
        />
        <rect
          x='327'
          y='183'
          width='146'
          height='154'
          rx='27'
          stroke='#ffffff'
          strokeOpacity='0.38'
        />
        <polygon
          points='400,210 428,226 428,258 400,274 372,258 372,226'
          fill='#ffffff'
          fillOpacity='0.18'
          stroke='#ffffff'
          strokeOpacity='0.72'
          strokeWidth='1.5'
        />
        <polygon
          points='400,222 418,232 418,252 400,262 382,252 382,232'
          fill='#ffffff'
        />
        <text
          x='400'
          y='299'
          textAnchor='middle'
          fill='#ffffff'
          fontSize='15'
          fontWeight='700'
        >
          New API
        </text>
        <text
          x='400'
          y='317'
          textAnchor='middle'
          fill='#dcefe9'
          fontFamily='ui-monospace, monospace'
          fontSize='9.5'
          letterSpacing='0.09em'
        >
          UNIFIED GATEWAY
        </text>
      </g>

      {/* Floating Status Pill */}
      <g className='pg-node'>
        <rect
          x='322'
          y='122'
          width='156'
          height='32'
          rx='16'
          className='fill-card/85'
          stroke='url(#pg-prism-beam)'
          strokeWidth='1.2'
        />
        <circle cx='340' cy='138' r='3.8' fill='#10b981' />
        <text
          x='352'
          y='142'
          fill='currentColor'
          fontFamily='ui-monospace, monospace'
          fontSize='10.5'
          fontWeight='600'
        >
          200 OK · 18ms
        </text>
      </g>

      {/* Right Upstream Provider Nodes */}
      {[
        { y: 94, name: 'OpenAI', sub: 'GPT · o-series', active: false },
        { y: 186, name: 'Anthropic', sub: 'Claude · Messages', active: true },
        { y: 278, name: 'Google', sub: 'Gemini · Vertex', active: false },
        { y: 370, name: 'DeepSeek & 50+', sub: 'Auto Load-Balance', active: false },
      ].map((node) => (
        <g key={node.name} className='pg-node'>
          <rect
            x='604'
            y={node.y}
            width='152'
            height='56'
            rx='16'
            className='fill-card/80'
            stroke={node.active ? 'url(#pg-prism-beam)' : 'var(--border)'}
            strokeWidth={node.active ? '1.5' : '1.2'}
          />
          <circle
            cx='626'
            cy={node.y + 28}
            r='9'
            fill={node.active ? 'url(#pg-core-grad)' : 'var(--muted)'}
          />
          <circle
            cx='626'
            cy={node.y + 28}
            r='3.2'
            fill={node.active ? '#ffffff' : 'currentColor'}
          />
          <text
            x='644'
            y={node.y + 25}
            fill='currentColor'
            fontSize='12.5'
            fontWeight='600'
          >
            {node.name}
          </text>
          <text
            x='644'
            y={node.y + 41}
            className='fill-muted-foreground'
            fontFamily='ui-monospace, monospace'
            fontSize='10'
          >
            {node.sub}
          </text>
        </g>
      ))}

      {/* Bottom architectural bar */}
      <rect
        x='266'
        y='456'
        width='268'
        height='28'
        rx='14'
        className='fill-card/75'
        stroke='url(#pg-prism-beam)'
        strokeOpacity='0.5'
      />
      <text
        x='400'
        y='474'
        textAnchor='middle'
        className='fill-muted-foreground'
        fontFamily='ui-monospace, monospace'
        fontSize='10'
        letterSpacing='0.06em'
      >
        UNIFIED PROTOCOL · ZERO-LOCKIN ROUTING
      </text>
    </svg>
  )
}
