import type { ThemeDefinition } from '@/src/data/themeConfig/types'

export const themeToCssVariables = (theme: ThemeDefinition): Record<string, string> => {
  const overlay = theme.background.overlay

  // Base theme variables
  const baseVars: Record<string, string> = {
    // Typography
    '--theme-font-body': theme.fonts.body,
    '--theme-font-heading': theme.fonts.heading,
    '--theme-font-mono': theme.fonts.mono || 'monospace',
    
    // Color palette
    '--theme-color-text-primary': theme.colors.textPrimary,
    '--theme-color-text-secondary': theme.colors.textSecondary,
    '--theme-color-surface': theme.colors.surface,
    '--theme-color-border': theme.colors.border,
    '--theme-color-accent': theme.colors.accent,
    '--theme-color-primary': theme.colors.primary || theme.colors.accent,
    '--theme-color-secondary': theme.colors.secondary || theme.colors.textSecondary,
    '--theme-color-success': theme.colors.success || '#10b981',
    '--theme-color-warning': theme.colors.warning || '#f59e0b',
    '--theme-color-error': theme.colors.error || '#ef4444',
    
    // Header component
    '--theme-header-bg': theme.components.header.bg,
    '--theme-header-border': theme.components.header.border,
    '--theme-header-text': theme.components.header.text,
    '--theme-header-text-hover': theme.components.header.textHover,
    '--theme-header-active-bg': theme.components.header.activeBg,
    '--theme-header-active-text': theme.components.header.activeText,
    '--theme-header-height': theme.components.header.height || '80px',
    '--theme-header-padding': theme.components.header.padding || '1rem',
    '--theme-header-backdrop-blur': theme.components.header.backdropBlur || '10px',
    '--theme-header-shadow': theme.components.header.shadow || '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    
    // Menu component
    '--theme-menu-bg': theme.components.menu.bg,
    '--theme-menu-border': theme.components.menu.border,
    '--theme-menu-text': theme.components.menu.text,
    '--theme-menu-text-hover': theme.components.menu.textHover,
    '--theme-menu-active-bg': theme.components.menu.activeBg,
    '--theme-menu-active-text': theme.components.menu.activeText,
    '--theme-menu-mobile-bg': theme.components.menu.mobileBg,
    '--theme-menu-mobile-border': theme.components.menu.mobileBorder,
    '--theme-menu-item-padding': theme.components.menu.itemPadding || '0.5rem 1rem',
    '--theme-menu-item-border-radius': theme.components.menu.itemBorderRadius || '0.5rem',
    '--theme-menu-item-gap': theme.components.menu.itemGap || '0.5rem',
    
    // Card component
    '--theme-card-bg': theme.components.card.bg,
    '--theme-card-border': theme.components.card.border,
    '--theme-card-text': theme.components.card.text,
    '--theme-card-text-secondary': theme.components.card.textSecondary,
    '--theme-card-shadow': theme.components.card.shadow,
    '--theme-card-shadow-hover': theme.components.card.shadowHover,
    '--theme-card-border-radius': theme.components.card.borderRadius || '1rem',
    '--theme-card-padding': theme.components.card.padding || '1.5rem',
    '--theme-card-hover-transform': theme.components.card.hoverTransform || 'translateY(-8px)',
    '--theme-card-hover-transition': theme.components.card.hoverTransition || 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    
    // Button component
    '--theme-button-primary-bg': theme.components.button.primary.bg,
    '--theme-button-primary-text': theme.components.button.primary.text,
    '--theme-button-primary-border': theme.components.button.primary.border,
    '--theme-button-primary-hover-bg': theme.components.button.primary.hoverBg,
    '--theme-button-primary-hover-text': theme.components.button.primary.hoverText,
    '--theme-button-primary-active-bg': theme.components.button.primary.activeBg,
    '--theme-button-primary-shadow': theme.components.button.primary.shadow,
    '--theme-button-secondary-bg': theme.components.button.secondary.bg,
    '--theme-button-secondary-text': theme.components.button.secondary.text,
    '--theme-button-secondary-border': theme.components.button.secondary.border,
    '--theme-button-secondary-hover-bg': theme.components.button.secondary.hoverBg,
    '--theme-button-secondary-hover-text': theme.components.button.secondary.hoverText,
    '--theme-button-secondary-active-bg': theme.components.button.secondary.activeBg,
    '--theme-button-secondary-shadow': theme.components.button.secondary.shadow,
    '--theme-button-outline-bg': theme.components.button.outline.bg,
    '--theme-button-outline-text': theme.components.button.outline.text,
    '--theme-button-outline-border': theme.components.button.outline.border,
    '--theme-button-outline-hover-bg': theme.components.button.outline.hoverBg,
    '--theme-button-outline-hover-text': theme.components.button.outline.hoverText,
    '--theme-button-outline-active-bg': theme.components.button.outline.activeBg,
    '--theme-button-outline-shadow': theme.components.button.outline.shadow,
    '--theme-button-border-radius': theme.components.button.borderRadius || '0.5rem',
    '--theme-button-padding': theme.components.button.padding || '0.5rem 1rem',
    '--theme-button-font-size': theme.components.button.fontSize || '1rem',
    '--theme-button-font-weight': theme.components.button.fontWeight || '500',
    '--theme-button-transition': theme.components.button.transition || 'all 0.2s ease',
    
    // Section component
    '--theme-section-bg': theme.components.section.bg,
    '--theme-section-text': theme.components.section.text,
    '--theme-section-text-secondary': theme.components.section.textSecondary,
    '--theme-section-padding': theme.components.section.padding || '2rem',
    '--theme-section-margin': theme.components.section.margin || '0',
    '--theme-section-border-radius': theme.components.section.borderRadius || '0',
    '--theme-section-border': theme.components.section.border || 'none',
    '--theme-section-shadow': theme.components.section.shadow || 'none',
    
    // Footer component
    '--theme-footer-bg': theme.components.footer.bg,
    '--theme-footer-border': theme.components.footer.border,
    '--theme-footer-text': theme.components.footer.text,
    '--theme-footer-text-secondary': theme.components.footer.textSecondary,
    '--theme-footer-link-text': theme.components.footer.linkText,
    '--theme-footer-link-hover': theme.components.footer.linkHover,
    '--theme-footer-padding': theme.components.footer.padding || '2rem',
    '--theme-footer-margin': theme.components.footer.margin || '0',
    '--theme-footer-backdrop-blur': theme.components.footer.backdropBlur || '10px',
    
    // Text styling
    '--theme-text-primary': theme.text.primary,
    '--theme-text-secondary': theme.text.secondary,
    '--theme-text-accent': theme.text.accent,
    '--theme-text-heading': theme.text.heading,
    '--theme-text-link': theme.text.link,
    '--theme-text-link-hover': theme.text.linkHover,
    '--theme-text-muted': theme.text.muted,
    '--theme-text-size-xs': theme.text.fontSize?.xs || '0.75rem',
    '--theme-text-size-sm': theme.text.fontSize?.sm || '0.875rem',
    '--theme-text-size-base': theme.text.fontSize?.base || '1rem',
    '--theme-text-size-lg': theme.text.fontSize?.lg || '1.125rem',
    '--theme-text-size-xl': theme.text.fontSize?.xl || '1.25rem',
    '--theme-text-size-2xl': theme.text.fontSize?.['2xl'] || '1.5rem',
    '--theme-text-size-3xl': theme.text.fontSize?.['3xl'] || '1.875rem',
    '--theme-text-size-4xl': theme.text.fontSize?.['4xl'] || '2.25rem',
    '--theme-text-weight-normal': theme.text.fontWeight?.normal || '400',
    '--theme-text-weight-medium': theme.text.fontWeight?.medium || '500',
    '--theme-text-weight-semibold': theme.text.fontWeight?.semibold || '600',
    '--theme-text-weight-bold': theme.text.fontWeight?.bold || '700',
    
    // Background
    '--theme-gradient-background': theme.background.gradient,
    '--theme-background-image': theme.background.image || 'none',
    '--theme-background-color': theme.background.color || 'transparent',
    '--theme-background-attachment': theme.background.attachment || 'fixed',
    '--theme-background-size': theme.background.size || 'cover',
    '--theme-background-position': theme.background.position || 'center',
    '--theme-background-repeat': theme.background.repeat || 'no-repeat',
    '--theme-background-overlay-image': overlay ? `url('${overlay.src}')` : 'none',
    '--theme-background-overlay-size': overlay?.size ?? 'cover',
    '--theme-background-overlay-repeat': overlay?.repeat ?? 'no-repeat',
    '--theme-background-overlay-position': overlay?.position ?? 'center',
    '--theme-background-overlay-opacity': overlay ? `${overlay.opacity ?? 0.35}` : '0',
    '--theme-background-overlay-blend-mode': overlay?.blendMode ?? 'normal',
    '--theme-background-overlay-animation': overlay?.animation ?? 'none',
    
    // Gradients
    '--theme-gradient-text': theme.gradients.text,
    '--theme-gradient-accent': theme.gradients.accent,
    '--theme-gradient-background': theme.gradients.background || theme.background.gradient,
    '--theme-gradient-card': theme.gradients.card || 'none',
    '--theme-gradient-button': theme.gradients.button || 'none',
    '--theme-gradient-border': theme.gradients.border || 'none',
    
    // Effects
    '--theme-glass-background': theme.effects.glassBackground,
    '--theme-glass-border': theme.effects.glassBorder,
    '--theme-scrollbar-track': theme.effects.scrollbarTrack,
    '--theme-scrollbar-thumb': theme.effects.scrollbarThumb,
    '--theme-scrollbar-thumb-hover': theme.effects.scrollbarThumbHover,
    '--theme-scrollbar-thumb-active': theme.effects.scrollbarThumbActive,
    '--theme-backdrop-blur': theme.effects.backdropBlur || '10px',
    '--theme-shadow': theme.effects.shadow || '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    '--theme-glow': theme.effects.glow || 'none',
}

  return baseVars
}
