import type { ThemeConfig, ThemeDefinition } from './types'

// Helper function to create component themes from base colors
const createComponentThemes = (base: {
  textPrimary: string
  textSecondary: string
  surface: string
  border: string
  accent: string
  glassBackground: string
  glassBorder: string
}): ThemeDefinition['components'] => {
  return {
    header: {
      bg: base.glassBackground,
      border: base.glassBorder,
      text: base.textPrimary,
      textHover: base.textPrimary,
      activeBg: 'rgba(255, 255, 255, 0.2)',
      activeText: base.textPrimary,
      height: '80px',
      padding: '1rem',
      backdropBlur: '10px',
      shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    },
    menu: {
      bg: 'transparent',
      border: base.border,
      text: `${base.textPrimary}CC`,
      textHover: base.textPrimary,
      activeBg: 'rgba(255, 255, 255, 0.2)',
      activeText: base.textPrimary,
      mobileBg: base.glassBackground,
      mobileBorder: base.glassBorder,
      itemPadding: '0.5rem 1rem',
      itemBorderRadius: '0.5rem',
      itemGap: '0.5rem',
    },
    card: {
      bg: base.surface,
      border: base.border,
      text: base.textPrimary,
      textSecondary: base.textSecondary,
      shadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      shadowHover: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      borderRadius: '1rem',
      padding: '1.5rem',
      hoverTransform: 'translateY(-8px)',
      hoverTransition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    button: {
      primary: {
        bg: base.accent,
        text: base.textPrimary,
        border: base.accent,
        hoverBg: base.accent,
        hoverText: base.textPrimary,
        activeBg: base.accent,
        shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      },
      secondary: {
        bg: base.surface,
        text: base.textPrimary,
        border: base.border,
        hoverBg: 'rgba(255, 255, 255, 0.1)',
        hoverText: base.textPrimary,
        activeBg: 'rgba(255, 255, 255, 0.15)',
        shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      },
      outline: {
        bg: 'transparent',
        text: base.textPrimary,
        border: base.border,
        hoverBg: 'rgba(255, 255, 255, 0.1)',
        hoverText: base.textPrimary,
        activeBg: 'rgba(255, 255, 255, 0.15)',
        shadow: 'none',
      },
      borderRadius: '0.5rem',
      padding: '0.5rem 1rem',
      fontSize: '1rem',
      fontWeight: '500',
      transition: 'all 0.2s ease',
    },
    section: {
      bg: 'transparent',
      text: base.textPrimary,
      textSecondary: base.textSecondary,
      padding: '2rem',
      margin: '0',
      borderRadius: '0',
      border: 'none',
      shadow: 'none',
    },
    footer: {
      bg: base.glassBackground,
      border: base.glassBorder,
      text: base.textSecondary,
      textSecondary: `${base.textSecondary}AA`,
      linkText: base.accent,
      linkHover: base.textPrimary,
      padding: '2rem',
      margin: '0',
      backdropBlur: '10px',
    },
  }
}

// Helper to create text theme
const createTextTheme = (base: {
  textPrimary: string
  textSecondary: string
  accent: string
}): ThemeDefinition['text'] => {
  return {
    primary: base.textPrimary,
    secondary: base.textSecondary,
    accent: base.accent,
    heading: base.textPrimary,
    link: base.accent,
    linkHover: base.textPrimary,
    muted: `${base.textSecondary}80`,
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
  }
}

export const allThemes: ThemeConfig = {
  default: {
    fonts: {
      body: "var(--font-inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif)",
      heading: "var(--font-inter, 'Poppins', 'Segoe UI', sans-serif)",
    },
    colors: {
      textPrimary: '#f8fafc',
      textSecondary: '#cbd5f5',
      surface: 'rgba(15, 23, 42, 0.85)',
      border: 'rgba(255, 255, 255, 0.15)',
      accent: '#a855f7',
    },
    components: createComponentThemes({
      textPrimary: '#f8fafc',
      textSecondary: '#cbd5f5',
      surface: 'rgba(15, 23, 42, 0.85)',
      border: 'rgba(255, 255, 255, 0.15)',
      accent: '#a855f7',
      glassBackground: 'rgba(255, 255, 255, 0.08)',
      glassBorder: 'rgba(255, 255, 255, 0.18)',
    }),
    text: createTextTheme({
      textPrimary: '#f8fafc',
      textSecondary: '#cbd5f5',
      accent: '#a855f7',
    }),
    background: {
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      overlay: null,
      animationId: 'canvas-default',
    },
    gradients: {
      text: 'linear-gradient(135deg, #818cf8 0%, #a855f7 100%)',
      accent: 'linear-gradient(45deg, #ef4444, #f97316, #ef4444)',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    effects: {
      glassBackground: 'rgba(255, 255, 255, 0.08)',
      glassBorder: 'rgba(255, 255, 255, 0.18)',
      scrollbarTrack: 'rgba(255, 255, 255, 0.12)',
      scrollbarThumb: 'rgba(255, 255, 255, 0.35)',
      scrollbarThumbHover: 'rgba(255, 255, 255, 0.55)',
      scrollbarThumbActive: 'rgba(255, 255, 255, 0.7)',
    },
  },
  noir: {
    fonts: {
      body: "'DM Sans', var(--font-inter, sans-serif)",
      heading: "'General Sans', 'DM Sans', sans-serif",
    },
    colors: {
      textPrimary: '#f3f4f6',
      textSecondary: '#9ca3af',
      surface: 'rgba(3, 7, 18, 0.9)',
      border: 'rgba(255, 255, 255, 0.08)',
      accent: '#22d3ee',
    },
    components: createComponentThemes({
      textPrimary: '#f3f4f6',
      textSecondary: '#9ca3af',
      surface: 'rgba(3, 7, 18, 0.9)',
      border: 'rgba(255, 255, 255, 0.08)',
      accent: '#22d3ee',
      glassBackground: 'rgba(2, 6, 23, 0.85)',
      glassBorder: 'rgba(255, 255, 255, 0.1)',
    }),
    text: createTextTheme({
      textPrimary: '#f3f4f6',
      textSecondary: '#9ca3af',
      accent: '#22d3ee',
    }),
    background: {
      gradient: 'linear-gradient(135deg, #020617 0%, #0f172a 60%, #1f2937 100%)',
      animationId: 'noir-particles',
    },
    gradients: {
      text: 'linear-gradient(120deg, #22d3ee, #a78bfa)',
      accent: 'linear-gradient(90deg, #22d3ee, #0ea5e9)',
      background: 'linear-gradient(135deg, #020617 0%, #0f172a 60%, #1f2937 100%)',
    },
    effects: {
      glassBackground: 'rgba(2, 6, 23, 0.85)',
      glassBorder: 'rgba(255, 255, 255, 0.1)',
      scrollbarTrack: 'rgba(2, 6, 23, 0.9)',
      scrollbarThumb: 'rgba(34, 211, 238, 0.35)',
      scrollbarThumbHover: 'rgba(34, 211, 238, 0.55)',
      scrollbarThumbActive: 'rgba(34, 211, 238, 0.75)',
    },
  },
  hologram: {
    fonts: {
      body: "'Sora', 'Space Grotesk', var(--font-inter, sans-serif)",
      heading: "'Orbitron', 'Sora', sans-serif",
    },
    colors: {
      textPrimary: '#e0f2fe',
      textSecondary: '#bae6fd',
      surface: 'rgba(8, 47, 73, 0.8)',
      border: 'rgba(14, 165, 233, 0.45)',
      accent: '#38bdf8',
    },
    components: createComponentThemes({
      textPrimary: '#e0f2fe',
      textSecondary: '#bae6fd',
      surface: 'rgba(8, 47, 73, 0.8)',
      border: 'rgba(14, 165, 233, 0.45)',
      accent: '#38bdf8',
      glassBackground: 'rgba(8, 47, 73, 0.7)',
      glassBorder: 'rgba(56, 189, 248, 0.4)',
    }),
    text: createTextTheme({
      textPrimary: '#e0f2fe',
      textSecondary: '#bae6fd',
      accent: '#38bdf8',
    }),
    background: {
      gradient: 'linear-gradient(135deg, #082f49 0%, #0ea5e9 60%, #38bdf8 100%)',
      overlay: {
        src: 'https://www.transparenttextures.com/patterns/diagmonds.png',
        size: 'auto 80%',
        repeat: 'repeat',
        opacity: 1,
      },
      animationId: 'hologram-video',
    },
    gradients: {
      text: 'linear-gradient(120deg, #38bdf8, #c084fc)',
      accent: 'linear-gradient(90deg, #22d3ee, #38bdf8)',
      background: 'linear-gradient(135deg, #082f49 0%, #0ea5e9 60%, #38bdf8 100%)',
    },
    effects: {
      glassBackground: 'rgba(8, 47, 73, 0.7)',
      glassBorder: 'rgba(56, 189, 248, 0.4)',
      scrollbarTrack: 'rgba(8, 47, 73, 0.6)',
      scrollbarThumb: 'rgba(14, 165, 233, 0.4)',
      scrollbarThumbHover: 'rgba(14, 165, 233, 0.65)',
      scrollbarThumbActive: 'rgba(14, 165, 233, 0.85)',
    },
  },
  starlight: {
    fonts: {
      body: "'Inter', 'Space Grotesk', sans-serif",
      heading: "'Playfair Display', 'Inter', serif",
    },
    colors: {
      textPrimary: '#fefce8',
      textSecondary: '#fef9c3',
      surface: 'rgba(15, 23, 42, 0.85)',
      border: 'rgba(248, 250, 252, 0.2)',
      accent: '#fcd34d',
    },
    components: createComponentThemes({
      textPrimary: '#fefce8',
      textSecondary: '#fef9c3',
      surface: 'rgba(15, 23, 42, 0.85)',
      border: 'rgba(248, 250, 252, 0.2)',
      accent: '#fcd34d',
      glassBackground: 'rgba(15, 23, 42, 0.75)',
      glassBorder: 'rgba(252, 211, 77, 0.35)',
    }),
    text: createTextTheme({
      textPrimary: '#fefce8',
      textSecondary: '#fef9c3',
      accent: '#fcd34d',
    }),
    background: {
      gradient: 'linear-gradient(135deg, #312e81 0%, #1e3a8a 50%, #4c1d95 100%)',
      overlay: {
        src: 'https://www.transparenttextures.com/patterns/stardust.png',
        size: '400px',
        repeat: 'repeat',
        opacity: 0.25,
        blendMode: 'screen',
      },
      animationId: 'starlight-image',
    },
    gradients: {
      text: 'linear-gradient(135deg, #fcd34d, #f472b6)',
      accent: 'linear-gradient(120deg, #fde68a, #f472b6)',
      background: 'linear-gradient(135deg, #312e81 0%, #1e3a8a 50%, #4c1d95 100%)',
    },
    effects: {
      glassBackground: 'rgba(15, 23, 42, 0.75)',
      glassBorder: 'rgba(252, 211, 77, 0.35)',
      scrollbarTrack: 'rgba(15, 23, 42, 0.7)',
      scrollbarThumb: 'rgba(252, 211, 77, 0.4)',
      scrollbarThumbHover: 'rgba(252, 211, 77, 0.6)',
      scrollbarThumbActive: 'rgba(252, 211, 77, 0.8)',
    },
  },
  neonburst: {
    fonts: {
      body: "'DM Sans', 'Space Grotesk', sans-serif",
      heading: "'Monument Extended', 'DM Sans', sans-serif",
    },
    colors: {
      textPrimary: '#f0f9ff',
      textSecondary: '#bae6fd',
      surface: 'rgba(2, 6, 23, 0.85)',
      border: 'rgba(59, 130, 246, 0.35)',
      accent: '#38bdf8',
    },
    components: createComponentThemes({
      textPrimary: '#f0f9ff',
      textSecondary: '#bae6fd',
      surface: 'rgba(2, 6, 23, 0.85)',
      border: 'rgba(59, 130, 246, 0.35)',
      accent: '#38bdf8',
      glassBackground: 'rgba(2, 6, 23, 0.85)',
      glassBorder: 'rgba(59, 130, 246, 0.4)',
    }),
    text: createTextTheme({
      textPrimary: '#f0f9ff',
      textSecondary: '#bae6fd',
      accent: '#38bdf8',
    }),
    background: {
      gradient: 'linear-gradient(135deg, #111827 0%, #1d4ed8 60%, #a855f7 100%)',
      overlay: null,
      animationId: 'neon-loop-gif',
    },
    gradients: {
      text: 'linear-gradient(120deg, #38bdf8, #a855f7)',
      accent: 'linear-gradient(90deg, #22d3ee, #8b5cf6)',
      background: 'linear-gradient(135deg, #111827 0%, #1d4ed8 60%, #a855f7 100%)',
    },
    effects: {
      glassBackground: 'rgba(2, 6, 23, 0.85)',
      glassBorder: 'rgba(59, 130, 246, 0.4)',
      scrollbarTrack: 'rgba(2, 6, 23, 0.9)',
      scrollbarThumb: 'rgba(56, 189, 248, 0.45)',
      scrollbarThumbHover: 'rgba(56, 189, 248, 0.65)',
      scrollbarThumbActive: 'rgba(56, 189, 248, 0.85)',
    },
  },
}
