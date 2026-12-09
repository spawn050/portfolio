/**
 * Design variants being compared during the revamp.
 * Each variant has light + dark colour tokens (applied as CSS custom properties by theme-manager.js).
 * Non-colour styling (fonts, radius, layout flourishes) lives in styles/variant-<id>.css,
 * scoped with html[data-variant="<id>"].
 */
window.THEMES = [
  {
    id: 'a',
    name: 'Minimal',
    light: {
      '--bg': '#FAFAF7',
      '--bg-alt': '#F0F0EB',
      '--card-bg': '#FFFFFF',
      '--text': '#111113',
      '--text-muted': '#5C5C63',
      '--accent': '#2447E8',
      '--accent-hover': '#1A36B8',
      '--on-accent': '#FFFFFF',
      '--border': '#E4E4DE',
      '--nav-bg': 'rgba(250, 250, 247, 0.8)',
      '--shadow-sm': '0 1px 2px rgba(17, 17, 19, 0.05)',
      '--shadow-md': '0 1px 3px rgba(17, 17, 19, 0.05), 0 8px 24px rgba(17, 17, 19, 0.04)',
      '--shadow-lg': '0 2px 6px rgba(17, 17, 19, 0.06), 0 16px 40px rgba(17, 17, 19, 0.08)'
    },
    dark: {
      '--bg': '#0C0C0E',
      '--bg-alt': '#1A1A1E',
      '--card-bg': '#131316',
      '--text': '#F4F4F5',
      '--text-muted': '#A0A0A8',
      '--accent': '#7C93FF',
      '--accent-hover': '#9FB0FF',
      '--on-accent': '#0C0C0E',
      '--border': '#25252B',
      '--nav-bg': 'rgba(12, 12, 14, 0.8)',
      '--shadow-sm': '0 1px 2px rgba(0, 0, 0, 0.4)',
      '--shadow-md': '0 1px 3px rgba(0, 0, 0, 0.4), 0 8px 24px rgba(0, 0, 0, 0.3)',
      '--shadow-lg': '0 2px 6px rgba(0, 0, 0, 0.5), 0 16px 40px rgba(0, 0, 0, 0.45)'
    }
  },
  {
    id: 'b',
    name: 'Techy',
    light: {
      '--bg': '#F2F6F4',
      '--bg-alt': '#E3EBE7',
      '--card-bg': '#FFFFFF',
      '--text': '#0E1A16',
      '--text-muted': '#506259',
      '--accent': '#0A7A52',
      '--accent-hover': '#065E3F',
      '--on-accent': '#FFFFFF',
      '--border': '#CFDAD4',
      '--nav-bg': 'rgba(242, 246, 244, 0.82)',
      '--shadow-sm': '0 1px 2px rgba(14, 26, 22, 0.06)',
      '--shadow-md': '0 4px 16px rgba(14, 26, 22, 0.07)',
      '--shadow-lg': '0 12px 36px rgba(10, 122, 82, 0.14)'
    },
    dark: {
      '--bg': '#080C12',
      '--bg-alt': '#121A25',
      '--card-bg': '#0E141D',
      '--text': '#E6EDF3',
      '--text-muted': '#8B98A9',
      '--accent': '#3DDC97',
      '--accent-hover': '#7AF0BC',
      '--on-accent': '#04140C',
      '--border': '#1E2937',
      '--nav-bg': 'rgba(8, 12, 18, 0.78)',
      '--shadow-sm': '0 1px 2px rgba(0, 0, 0, 0.5)',
      '--shadow-md': '0 4px 16px rgba(0, 0, 0, 0.45)',
      '--shadow-lg': '0 12px 40px rgba(61, 220, 151, 0.12)'
    }
  },
  {
    id: 'c',
    name: 'Playful',
    light: {
      '--bg': '#FFF3DC',
      '--bg-alt': '#FFE3A8',
      '--card-bg': '#FFFFFF',
      '--text': '#1B1B1B',
      '--text-muted': '#554F40',
      '--accent': '#E8431F',
      '--accent-hover': '#B83214',
      '--on-accent': '#FFFFFF',
      '--border': '#1B1B1B',
      '--nav-bg': '#FFF3DC',
      '--shadow-sm': '2px 2px 0 #1B1B1B',
      '--shadow-md': '5px 5px 0 #1B1B1B',
      '--shadow-lg': '8px 8px 0 #1B1B1B'
    },
    dark: {
      '--bg': '#17141F',
      '--bg-alt': '#2B2540',
      '--card-bg': '#211D2E',
      '--text': '#F6EFE0',
      '--text-muted': '#BDB6CC',
      '--accent': '#FF7A59',
      '--accent-hover': '#FFA088',
      '--on-accent': '#17141F',
      '--border': '#F6EFE0',
      '--nav-bg': '#17141F',
      '--shadow-sm': '2px 2px 0 #FF7A59',
      '--shadow-md': '5px 5px 0 #FF7A59',
      '--shadow-lg': '8px 8px 0 #FF7A59'
    }
  }
];
