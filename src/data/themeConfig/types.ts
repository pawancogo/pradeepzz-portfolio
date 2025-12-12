import type { BackgroundAnimationId } from '../backgroundAnimations/types'

export type BackgroundOverlay = {
  src: string
  size?: string
  repeat?: string
  position?: string
  opacity?: number
  blendMode?: string
  animation?: string
}

// Component-specific theme configurations
export type HeaderTheme = {
  bg: string
  border: string
  text: string
  textHover: string
  activeBg: string
  activeText: string
  height?: string
  padding?: string
  backdropBlur?: string
  shadow?: string
}

export type MenuTheme = {
  bg: string
  border: string
  text: string
  textHover: string
  activeBg: string
  activeText: string
  mobileBg: string
  mobileBorder: string
  itemPadding?: string
  itemBorderRadius?: string
  itemGap?: string
}

export type CardTheme = {
  bg: string
  border: string
  text: string
  textSecondary: string
  shadow: string
  shadowHover: string
  borderRadius?: string
  padding?: string
  hoverTransform?: string
  hoverTransition?: string
}

export type ButtonTheme = {
  primary: {
    bg: string
    text: string
    border: string
    hoverBg: string
    hoverText: string
    activeBg: string
    shadow: string
  }
  secondary: {
    bg: string
    text: string
    border: string
    hoverBg: string
    hoverText: string
    activeBg: string
    shadow: string
  }
  outline: {
    bg: string
    text: string
    border: string
    hoverBg: string
    hoverText: string
    activeBg: string
    shadow: string
  }
  borderRadius?: string
  padding?: string
  fontSize?: string
  fontWeight?: string
  transition?: string
}

export type SectionTheme = {
  bg: string
  text: string
  textSecondary: string
  padding?: string
  margin?: string
  borderRadius?: string
  border?: string
  shadow?: string
}

export type FooterTheme = {
  bg: string
  border: string
  text: string
  textSecondary: string
  linkText: string
  linkHover: string
  padding?: string
  margin?: string
  backdropBlur?: string
}

export type TextTheme = {
  primary: string
  secondary: string
  accent: string
  heading: string
  link: string
  linkHover: string
  muted: string
  fontSize?: {
    xs?: string
    sm?: string
    base?: string
    lg?: string
    xl?: string
    '2xl'?: string
    '3xl'?: string
    '4xl'?: string
  }
  fontWeight?: {
    normal?: string
    medium?: string
    semibold?: string
    bold?: string
  }
}

export type BackgroundTheme = {
  gradient: string
  overlay?: BackgroundOverlay | null
  animationId?: BackgroundAnimationId
  image?: string | null
  color?: string
  attachment?: string
  size?: string
  position?: string
  repeat?: string
}

export type GradientTheme = {
  text: string
  accent: string
  background: string
  card?: string
  button?: string
  border?: string
}

export type EffectsTheme = {
  glassBackground: string
  glassBorder: string
  scrollbarTrack: string
  scrollbarThumb: string
  scrollbarThumbHover: string
  scrollbarThumbActive: string
  backdropBlur?: string
  shadow?: string
  glow?: string
}

// Main theme definition with all component categories
export type ThemeDefinition = {
  // Typography
  fonts: {
    body: string
    heading: string
    mono?: string
  }
  
  // Color palette
  colors: {
    textPrimary: string
    textSecondary: string
    surface: string
    border: string
    accent: string
    primary?: string
    secondary?: string
    success?: string
    warning?: string
    error?: string
  }
  
  // Component-specific themes
  components: {
    header: HeaderTheme
    menu: MenuTheme
    card: CardTheme
    button: ButtonTheme
    section: SectionTheme
    footer: FooterTheme
  }
  
  // Text styling
  text: TextTheme
  
  // Background configuration
  background: BackgroundTheme
  
  // Gradients
  gradients: GradientTheme
  
  // Effects (glass, scrollbar, etc.)
  effects: EffectsTheme
  
  // Custom animation configuration (for custom animations)
  customAnimation?: {
    type: 'animated-background' | 'particles' | 'gradient' | 'other'
    component?: string
    props?: Record<string, unknown>
  }
}

export type ThemeRecord = {
  default: ThemeDefinition
} & Record<string, ThemeDefinition>

export type ThemeConfig = ThemeRecord
export type ThemeName = keyof ThemeRecord
