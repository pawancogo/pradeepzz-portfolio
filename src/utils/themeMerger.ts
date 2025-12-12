import type { ThemeDefinition } from '@/src/data/themeConfig/types'
import { allThemes } from '@/src/data/themeConfig/allThemes'

/**
 * Merges API theme config with default theme config
 * Ensures all required fields are present with fallbacks
 */
export function mergeThemeWithDefaults(
  apiConfig: Partial<ThemeDefinition> | null | undefined
): ThemeDefinition {
  const defaultTheme = allThemes.default

  if (!apiConfig) {
    return defaultTheme
  }

  // Deep merge: API config takes precedence, but defaults fill in missing values
  return {
    fonts: {
      body: apiConfig.fonts?.body || defaultTheme.fonts.body,
      heading: apiConfig.fonts?.heading || defaultTheme.fonts.heading,
      mono: apiConfig.fonts?.mono || defaultTheme.fonts.mono,
    },
    colors: {
      textPrimary: apiConfig.colors?.textPrimary || defaultTheme.colors.textPrimary,
      textSecondary: apiConfig.colors?.textSecondary || defaultTheme.colors.textSecondary,
      surface: apiConfig.colors?.surface || defaultTheme.colors.surface,
      border: apiConfig.colors?.border || defaultTheme.colors.border,
      accent: apiConfig.colors?.accent || defaultTheme.colors.accent,
      primary: apiConfig.colors?.primary || defaultTheme.colors.primary,
      secondary: apiConfig.colors?.secondary || defaultTheme.colors.secondary,
      success: apiConfig.colors?.success || defaultTheme.colors.success,
      warning: apiConfig.colors?.warning || defaultTheme.colors.warning,
      error: apiConfig.colors?.error || defaultTheme.colors.error,
    },
    components: {
      header: {
        ...defaultTheme.components.header,
        ...apiConfig.components?.header,
      },
      menu: {
        ...defaultTheme.components.menu,
        ...apiConfig.components?.menu,
      },
      card: {
        ...defaultTheme.components.card,
        ...apiConfig.components?.card,
      },
      button: {
        primary: {
          ...defaultTheme.components.button.primary,
          ...apiConfig.components?.button?.primary,
        },
        secondary: {
          ...defaultTheme.components.button.secondary,
          ...apiConfig.components?.button?.secondary,
        },
        outline: {
          ...defaultTheme.components.button.outline,
          ...apiConfig.components?.button?.outline,
        },
        borderRadius: apiConfig.components?.button?.borderRadius || defaultTheme.components.button.borderRadius,
        padding: apiConfig.components?.button?.padding || defaultTheme.components.button.padding,
        fontSize: apiConfig.components?.button?.fontSize || defaultTheme.components.button.fontSize,
        fontWeight: apiConfig.components?.button?.fontWeight || defaultTheme.components.button.fontWeight,
        transition: apiConfig.components?.button?.transition || defaultTheme.components.button.transition,
      },
      section: {
        ...defaultTheme.components.section,
        ...apiConfig.components?.section,
      },
      footer: {
        ...defaultTheme.components.footer,
        ...apiConfig.components?.footer,
      },
    },
    text: {
      ...defaultTheme.text,
      ...apiConfig.text,
      fontSize: {
        ...defaultTheme.text.fontSize,
        ...apiConfig.text?.fontSize,
      },
      fontWeight: {
        ...defaultTheme.text.fontWeight,
        ...apiConfig.text?.fontWeight,
      },
    },
    background: {
      ...defaultTheme.background,
      ...apiConfig.background,
      overlay: apiConfig.background?.overlay !== undefined 
        ? apiConfig.background.overlay 
        : defaultTheme.background.overlay,
    },
    gradients: {
      ...defaultTheme.gradients,
      ...apiConfig.gradients,
    },
    effects: {
      ...defaultTheme.effects,
      ...apiConfig.effects,
    },
    customAnimation: apiConfig.customAnimation || defaultTheme.customAnimation,
  }
}

