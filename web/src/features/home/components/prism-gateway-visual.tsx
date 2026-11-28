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
 * Theme-aware Monochrome Liquid Glass architectural gateway diagram.
 * Automatically adapts between crisp silver-white (light) and obsidian-glass (dark),
 * with restrained animated routing signal pulses respecting prefers-reduced-motion.
 */
export function PrismGatewayVisual() {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 800 520'
      fill='none'
      role='img'
      aria-label='New API Prism Gateway Architecture'
      className='prism-gateway-svg block h-auto w-full rounded-[1.15rem]'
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
            r='0.95'
            fill='currentColor'
            fillOpacity='0.11'
          />
        </pattern>
        <radialGradient id='pg-vignette' cx='50%' cy='50%' r='48%'>
          <stop offset='0%' stopColor='currentColor' stopOpacity='0.09' />
          <stop offset='65%' stopColor='currentColor' stopOpacity='0.02' />
          <stop offset='100%' stopColor='currentColor' stopOpacity='0' />
        </radialGradient>
      </defs>

      {/* Adaptive Canvas */}
      <rect width='800' height='520' rx='20' className='fill-background/80' />
      <rect width='800' height='520' rx='20' fill='url(#pg-dots)' />
      <circle cx='400' cy='260' r='245' fill='url(#pg-vignette)' />

      {/* Expanding hub breathing halo */}
      <circle
        cx='400'
        cy='260'
        r='96'
        stroke='currentColor'
        strokeWidth='1.5'
        className='pg-halo'
      />
      {/* Architectural orbital rings */}
      <circle
        cx='400'
        cy='260'
        r='118'
        stroke='currentColor'
        strokeOpacity='0.14'
        strokeDasharray='3 6'
      />
      <circle
        cx='400'
        cy='260'
        r='172'
        stroke='currentColor'
        strokeOpacity='0.07'
      />

      {/* Routing paths: Clients -> Core */}
      <path
        id='pg-path-in-1'
        d='M 192 178 C 255 178, 268 242, 326 254'
        stroke='currentColor'
        strokeOpacity='0.28'
        strokeWidth='1.6'
        strokeLinecap='round'
      />
      <path
        id='pg-path-in-2'
        d='M 192 260 L 326 260'
        stroke='currentColor'
        strokeOpacity='0.65'
        strokeWidth='2'
        strokeLinecap='round'
      />
      <path
        id='pg-path-in-3'
        d='M 192 342 C 255 342, 268 278, 326 266'
        stroke='currentColor'
        strokeOpacity='0.28'
        strokeWidth='1.6'
        strokeLinecap='round'
      />

      {/* Routing paths: Core -> Upstream Providers */}
      <path
        id='pg-path-out-1'
        d='M 474 246 C 534 238, 545 122, 604 122'
        stroke='currentColor'
        strokeOpacity='0.34'
        strokeWidth='1.6'
        strokeLinecap='round'
      />
      <path
        id='pg-path-out-2'
        d='M 474 255 C 532 252, 548 214, 604 214'
        stroke='currentColor'
        strokeOpacity='0.65'
        strokeWidth='1.9'
        strokeLinecap='round'
      />
      <path
        id='pg-path-out-3'
        d='M 474 265 C 532 268, 548 306, 604 306'
        stroke='currentColor'
        strokeOpacity='0.4'
        strokeWidth='1.7'
        strokeLinecap='round'
      />
      <path
        id='pg-path-out-4'
        d='M 474 274 C 534 282, 545 398, 604 398'
        stroke='currentColor'
        strokeOpacity='0.28'
        strokeWidth='1.6'
        strokeLinecap='round'
      />

      {/* Restrained animated signal pulses */}
      <circle r='3.5' fill='currentColor' className='pg-pulse'>
        <animateMotion dur='2.8s' repeatCount='indefinite' path='M 192 260 L 326 260' />
      </circle>
      <circle r='3.2' fill='currentColor' className='pg-pulse'>
        <animateMotion
          dur='3.2s'
          repeatCount='indefinite'
          path='M 474 255 C 532 252, 548 214, 604 214'
        />
      </circle>
      <circle r='2.8' fill='currentColor' fillOpacity='0.6' className='pg-pulse'>
        <animateMotion
          dur='3.8s'
          begin='0.9s'
          repeatCount='indefinite'
          path='M 474 265 C 532 268, 548 306, 604 306'
        />
      </circle>

      {/* Left Client Nodes */}
      <g>
        <rect
          x='44'
          y='148'
          width='148'
          height='60'
          rx='16'
          className='fill-card stroke-border'
          strokeWidth='1.1'
        />
        <rect
          x='58'
          y='164'
          width='28'
          height='28'
          rx='9'
          className='fill-muted stroke-border'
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

      <g>
        <rect
          x='44'
          y='230'
          width='148'
          height='60'
          rx='16'
          className='fill-card stroke-foreground/45'
          strokeWidth='1.2'
        />
        <rect
          x='58'
          y='246'
          width='28'
          height='28'
          rx='9'
          className='fill-primary'
        />
        <path
          d='M67 260h10M72 255v10'
          className='stroke-primary-foreground'
          strokeWidth='1.7'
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

      <g>
        <rect
          x='44'
          y='312'
          width='148'
          height='60'
          rx='16'
          className='fill-card stroke-border'
          strokeWidth='1.1'
        />
        <rect
          x='58'
          y='328'
          width='28'
          height='28'
          rx='9'
          className='fill-muted stroke-border'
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

      {/* Central Monochrome Core Hub */}
      <g>
        <rect
          x='326'
          y='182'
          width='148'
          height='156'
          rx='28'
          className='fill-primary'
        />
        <rect
          x='327'
          y='183'
          width='146'
          height='154'
          rx='27'
          className='stroke-primary-foreground/25'
        />
        <polygon
          points='400,210 428,226 428,258 400,274 372,258 372,226'
          className='fill-primary-foreground/12 stroke-primary-foreground/55'
          strokeWidth='1.4'
        />
        <polygon
          points='400,222 418,232 418,252 400,262 382,252 382,232'
          className='fill-primary-foreground'
        />
        <text
          x='400'
          y='299'
          textAnchor='middle'
          className='fill-primary-foreground'
          fontSize='15'
          fontWeight='700'
        >
          New API
        </text>
        <text
          x='400'
          y='317'
          textAnchor='middle'
          className='fill-primary-foreground/70'
          fontFamily='ui-monospace, monospace'
          fontSize='9.5'
          letterSpacing='0.09em'
        >
          UNIFIED GATEWAY
        </text>
      </g>

      {/* Floating Status Pill */}
      <g>
        <rect
          x='322'
          y='122'
          width='156'
          height='32'
          rx='16'
          className='fill-card stroke-border'
        />
        <circle cx='340' cy='138' r='3.5' fill='currentColor' />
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
        <g key={node.name}>
          <rect
            x='604'
            y={node.y}
            width='152'
            height='56'
            rx='16'
            className={
              node.active
                ? 'fill-card stroke-foreground/35'
                : 'fill-card stroke-border'
            }
          />
          <circle
            cx='626'
            cy={node.y + 28}
            r='9'
            className={node.active ? 'fill-primary' : 'fill-muted stroke-border'}
          />
          <circle
            cx='626'
            cy={node.y + 28}
            r='3.2'
            className={
              node.active ? 'fill-primary-foreground' : 'fill-foreground'
            }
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
        className='fill-card/85 stroke-border'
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
