import type { BackendPresetId, PresetId, Theme, Values } from './types'

export interface ThemeTokenMeta {
  key: string
  label: string
  group: 'core' | 'detail'
}

export interface PalettePreset {
  id: PresetId
  backendPreset: BackendPresetId
  name: string
  tagline: string
  scheme: 'dark' | 'light'
  tokens: Record<string, string>
}

export const THEME_TOKENS: ThemeTokenMeta[] = [
  { key: 'bg', label: 'Base', group: 'core' },
  { key: 'surface', label: 'Surface', group: 'core' },
  { key: 'fg', label: 'Text', group: 'core' },
  { key: 'accent', label: 'Accent', group: 'core' },
  { key: 'bg-elevated', label: 'Panel', group: 'detail' },
  { key: 'surface-hover', label: 'Surface Hover', group: 'detail' },
  { key: 'border', label: 'Hairline', group: 'detail' },
  { key: 'border-strong', label: 'Strong Border', group: 'detail' },
  { key: 'fg-muted', label: 'Muted Text', group: 'detail' },
  { key: 'fg-subtle', label: 'Subtle Text', group: 'detail' },
  { key: 'accent-fg', label: 'Accent Text', group: 'detail' },
  { key: 'ok', label: 'Ready / OK', group: 'detail' },
  { key: 'warn', label: 'Caution', group: 'detail' },
  { key: 'danger', label: 'Error', group: 'detail' },
]

export const CORE_TOKEN_KEYS = ['bg', 'surface', 'fg', 'accent'] as const

export const PALETTE_PRESETS: PalettePreset[] = [
  {
    id: 'ember',
    backendPreset: 'ember',
    name: 'Ice',
    tagline: 'Cobalt glass, straight from the freezer',
    scheme: 'dark',
    tokens: {
      bg: '#0a1c3a',
      'bg-elevated': '#0f264b',
      surface: '#17335f',
      'surface-hover': '#1f4174',
      border: '#274a80',
      'border-strong': '#4f7ab8',
      fg: '#f1f7ff',
      'fg-muted': '#adc6e6',
      'fg-subtle': '#86a4cb',
      accent: '#cfe6ff',
      'accent-fg': '#0a1c3a',
      ok: '#7fe0b5',
      warn: '#ffd98a',
      danger: '#ff9d9d',
    },
  },
  {
    id: 'obsidian',
    backendPreset: 'obsidian',
    name: 'Coal',
    tagline: 'Plain dark, no colour',
    scheme: 'dark',
    tokens: {
      bg: '#0e0f11',
      'bg-elevated': '#15171a',
      surface: '#1d2024',
      'surface-hover': '#272b30',
      border: '#2c3036',
      'border-strong': '#4b525b',
      fg: '#f3f5f7',
      'fg-muted': '#a9b0b8',
      'fg-subtle': '#7d858e',
      accent: '#e6eaee',
      'accent-fg': '#0e0f11',
      ok: '#8fc7a3',
      warn: '#dcbf86',
      danger: '#e59a9a',
    },
  },
  {
    id: 'paper',
    backendPreset: 'paper',
    name: 'Frost',
    tagline: 'Light, for a bright room',
    scheme: 'light',
    tokens: {
      bg: '#e9f1f9',
      'bg-elevated': '#f7fbff',
      surface: '#d9e6f3',
      'surface-hover': '#cbdcee',
      border: '#bccfe3',
      'border-strong': '#7f9cbd',
      fg: '#0b1f3d',
      'fg-muted': '#3d5575',
      'fg-subtle': '#5f7694',
      accent: '#123a7a',
      'accent-fg': '#f7fbff',
      ok: '#17603f',
      warn: '#6e4a00',
      danger: '#a01722',
    },
  },
  {
    id: 'vice',
    backendPreset: 'vice',
    name: 'Cranberry',
    tagline: 'Deep berry red',
    scheme: 'dark',
    tokens: {
      bg: '#2b0714',
      'bg-elevated': '#380b1c',
      surface: '#4a1026',
      'surface-hover': '#5b1631',
      border: '#6b2140',
      'border-strong': '#a84a6c',
      fg: '#fff1f3',
      'fg-muted': '#e6b3c0',
      'fg-subtle': '#c48799',
      accent: '#ffb3bf',
      'accent-fg': '#2b0714',
      ok: '#8fe0b0',
      warn: '#ffe27a',
      danger: '#ffa6a0',
    },
  },
  {
    id: 'ocean',
    backendPreset: 'ocean',
    name: 'Pine',
    tagline: 'Dark forest green',
    scheme: 'dark',
    tokens: {
      bg: '#07231d',
      'bg-elevated': '#0b2f27',
      surface: '#124035',
      'surface-hover': '#194f42',
      border: '#226051',
      'border-strong': '#4a9480',
      fg: '#effaf5',
      'fg-muted': '#a8d3c4',
      'fg-subtle': '#7fb09f',
      accent: '#bff0d4',
      'accent-fg': '#07231d',
      ok: '#7fe7a9',
      warn: '#ffd98a',
      danger: '#ffa39b',
    },
  },
  {
    id: 'leonida',
    backendPreset: 'leonida',
    name: 'Honey',
    tagline: 'Warm amber brown',
    scheme: 'dark',
    tokens: {
      bg: '#2a1804',
      'bg-elevated': '#372107',
      surface: '#492d0b',
      'surface-hover': '#593812',
      border: '#6b4619',
      'border-strong': '#a87a3c',
      fg: '#fff6e6',
      'fg-muted': '#e5c79a',
      'fg-subtle': '#c2a06e',
      accent: '#ffcf70',
      'accent-fg': '#2a1804',
      ok: '#a5dd9a',
      warn: '#ffe08f',
      danger: '#ff8f7d',
    },
  },
]

// Preserve saved palettes and their overrides without offering them in either picker.
const LEGACY_PRESETS: PalettePreset[] = [
  {
    id: 'zinc',
    backendPreset: 'zinc',
    name: 'Zinc',
    tagline: 'Cool neutral dark',
    scheme: 'dark',
    tokens: {
      bg: '#18181b',
      'bg-elevated': '#1f1f23',
      surface: '#27272c',
      'surface-hover': '#313138',
      border: '#32323a',
      'border-strong': '#4d4d59',
      fg: '#f4f4f6',
      'fg-muted': '#a1a1aa',
      'fg-subtle': '#71717a',
      accent: '#f4f4f6',
      'accent-fg': '#18181b',
      ok: '#7ea68d',
      warn: '#c2a46e',
      danger: '#c67d81',
    },
  },
  {
    id: 'chalk',
    backendPreset: 'chalk',
    name: 'Chalk',
    tagline: 'Crisp studio gray',
    scheme: 'light',
    tokens: {
      bg: '#e6e6e4',
      'bg-elevated': '#f0f0ee',
      surface: '#dcdcd9',
      'surface-hover': '#d0d0cc',
      border: '#c4c4c0',
      'border-strong': '#92928d',
      fg: '#171717',
      'fg-muted': '#4a4a48',
      'fg-subtle': '#72726f',
      accent: '#1a1a1a',
      'accent-fg': '#f5f5f3',
      ok: '#386144',
      warn: '#755318',
      danger: '#8c3838',
    },
  },
  {
    id: 'ink',
    backendPreset: 'obsidian',
    name: 'Ink',
    tagline: 'Pure high-contrast B&W',
    scheme: 'dark',
    tokens: {
      bg: '#000000',
      'bg-elevated': '#080808',
      surface: '#111111',
      'surface-hover': '#1d1d1d',
      border: '#2c2c2c',
      'border-strong': '#686868',
      fg: '#ffffff',
      'fg-muted': '#c2c2c2',
      'fg-subtle': '#808080',
      accent: '#ffffff',
      'accent-fg': '#000000',
      ok: '#ffffff',
      warn: '#b8b8b8',
      danger: '#ffffff',
    },
  },
]

const ALL_PRESETS = [...PALETTE_PRESETS, ...LEGACY_PRESETS]
const HEX_RE = /^#[\da-f]{6}$/i

export function isValidHex(value: string): boolean {
  return HEX_RE.test(value.trim())
}

export function normalizeHex(value: string): string {
  return value.trim().toLowerCase()
}

export function getPreset(id: PresetId): PalettePreset {
  return ALL_PRESETS.find(preset => preset.id === id) ?? PALETTE_PRESETS[0]
}

const INK_PRESET = getPreset('ink')

function matchesPresetColors(colors: Values, preset: PalettePreset): boolean {
  return THEME_TOKENS.every(({ key }) => {
    const actual = colors[key]
    return typeof actual === 'string' && actual.toLowerCase() === preset.tokens[key].toLowerCase()
  })
}

export function detectActivePreset(theme: Theme): PresetId {
  if (theme.preset === 'obsidian' && matchesPresetColors(theme.colors, INK_PRESET)) {
    return 'ink'
  }
  const found = ALL_PRESETS.find(
    preset => preset.id !== 'ink' && preset.backendPreset === theme.preset,
  )
  return found ? found.id : 'ember'
}

export function hasCustomTokenOverrides(theme: Theme): boolean {
  const active = detectActivePreset(theme)
  if (active === 'ink') return false
  return Object.keys(theme.colors).length > 0
}

export function buildThemeForPreset(id: PresetId): Theme {
  const preset = getPreset(id)
  if (id === 'ink') {
    return {
      preset: preset.backendPreset,
      colors: { ...preset.tokens },
    }
  }
  return {
    preset: preset.backendPreset,
    colors: {},
  }
}

export function resolveEffectiveTokens(theme: Theme): Record<string, string> {
  const active = detectActivePreset(theme)
  const base = getPreset(active).tokens
  const resolved: Record<string, string> = { ...base }
  for (const { key } of THEME_TOKENS) {
    const override = theme.colors[key]
    if (override && isValidHex(override)) {
      resolved[key] = normalizeHex(override)
    }
  }
  return resolved
}

export function contrastInkForHex(hex: string): string {
  const clean = hex.replace('#', '')
  const r = Number.parseInt(clean.slice(0, 2), 16)
  const g = Number.parseInt(clean.slice(2, 4), 16)
  const b = Number.parseInt(clean.slice(4, 6), 16)
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return luminance > 0.54 ? '#0c0c0c' : '#ffffff'
}

export function applyThemeToDocument(theme: Theme): void {
  const root = document.documentElement
  const active = detectActivePreset(theme)
  root.dataset.theme = active
  const resolved = resolveEffectiveTokens(theme)
  for (const { key } of THEME_TOKENS) {
    const custom = theme.colors[key]
    if (custom && isValidHex(custom)) {
      root.style.setProperty('--' + key, normalizeHex(custom))
    } else if (active === 'ink') {
      root.style.setProperty('--' + key, resolved[key])
    } else {
      root.style.removeProperty('--' + key)
    }
  }
  // The second accent colour belongs to the preset. A custom accent stays plain.
  if (isValidHex(theme.colors.accent ?? '')) root.style.setProperty('--glow', normalizeHex(theme.colors.accent!))
  else root.style.removeProperty('--glow')
}

export function formatCssTokensSnippet(theme: Theme): string {
  const active = getPreset(detectActivePreset(theme))
  const resolved = resolveEffectiveTokens(theme)
  const lines = THEME_TOKENS.map(({ key }) => `  --${key}: ${resolved[key]};`)
  return `/* Vodka Ice — ${active.name} Palette */\n:root {\n  color-scheme: ${active.scheme};\n${lines.join('\n')}\n}\n`
}
