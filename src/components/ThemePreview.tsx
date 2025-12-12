'use client'

import { useMemo } from 'react'
import type { ThemeDefinition } from '@/src/data/themeConfig/types'
import { mergeThemeWithDefaults } from '@/src/utils/themeMerger'

interface ThemePreviewProps {
  themeConfig: Partial<ThemeDefinition> | null
  className?: string
}

export default function ThemePreview({ themeConfig, className = '' }: ThemePreviewProps) {
  const theme = useMemo(() => {
    if (!themeConfig) return null
    return mergeThemeWithDefaults(themeConfig)
  }, [themeConfig])

  if (!theme) {
    return (
      <div className={`theme-preview-placeholder ${className}`}>
        <p>No theme configuration available</p>
      </div>
    )
  }

  const bgGradient = theme.background.gradient
  const headerBg = theme.components.header.bg
  const headerBorder = theme.components.header.border
  const headerText = theme.components.header.text
  const menuText = theme.components.menu.text
  const menuActiveBg = theme.components.menu.activeBg
  const cardBg = theme.components.card.bg
  const cardBorder = theme.components.card.border
  const cardText = theme.components.card.text
  const cardTextSecondary = theme.components.card.textSecondary
  const btnPrimaryBg = theme.components.button.primary.bg
  const btnPrimaryText = theme.components.button.primary.text
  const btnSecondaryBg = theme.components.button.secondary.bg
  const btnSecondaryText = theme.components.button.secondary.text
  const btnOutlineBorder = theme.components.button.outline.border
  const btnOutlineText = theme.components.button.outline.text
  const textPrimary = theme.colors.textPrimary
  const textSecondary = theme.colors.textSecondary
  const accent = theme.colors.accent
  const headingFont = theme.fonts.heading
  const bodyFont = theme.fonts.body
  const footerBg = theme.components.footer.bg
  const footerBorder = theme.components.footer.border
  const footerText = theme.components.footer.text
  const footerLinkText = theme.components.footer.linkText

  return (
    <div 
      className={`theme-preview-wrapper ${className}`}
      style={{ 
        background: bgGradient,
        minHeight: '600px',
        padding: '40px',
        position: 'relative',
        borderRadius: '8px',
        overflow: 'hidden'
      }}
    >
      {/* Header Preview */}
      <div 
        className="preview-header"
        style={{
          background: headerBg,
          borderBottom: `1px solid ${headerBorder}`,
          padding: '16px 24px',
          borderRadius: '8px 8px 0 0',
          backdropFilter: 'blur(10px)',
          marginBottom: '24px'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ color: headerText, fontWeight: 600, fontSize: '18px' }}>
            <i className="fas fa-user-circle"></i> Portfolio Name
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <a 
              href="#" 
              style={{ 
                color: menuText, 
                padding: '8px 16px', 
                borderRadius: '6px', 
                textDecoration: 'none', 
                background: menuActiveBg 
              }}
            >
              Home
            </a>
            <a 
              href="#" 
              style={{ 
                color: menuText, 
                padding: '8px 16px', 
                borderRadius: '6px', 
                textDecoration: 'none' 
              }}
            >
              About
            </a>
            <a 
              href="#" 
              style={{ 
                color: menuText, 
                padding: '8px 16px', 
                borderRadius: '6px', 
                textDecoration: 'none' 
              }}
            >
              Projects
            </a>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ color: textPrimary, fontFamily: headingFont, marginBottom: '16px' }}>
          Section Title
        </h2>
        <p style={{ color: textSecondary, marginBottom: '24px', fontFamily: bodyFont }}>
          This is a preview of how your theme will look. All components are styled according to your theme configuration.
        </p>

        {/* Cards Preview */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '20px', 
          marginBottom: '24px' 
        }}>
          <div 
            className="preview-card"
            style={{
              background: cardBg,
              border: `1px solid ${cardBorder}`,
              borderRadius: '12px',
              padding: '20px',
              backdropFilter: 'blur(10px)'
            }}
          >
            <h3 style={{ color: cardText, marginBottom: '12px', fontSize: '18px' }}>
              Card Title
            </h3>
            <p style={{ color: cardTextSecondary, fontSize: '14px', lineHeight: 1.6 }}>
              Card content preview with secondary text color.
            </p>
          </div>
          <div 
            className="preview-card"
            style={{
              background: cardBg,
              border: `1px solid ${cardBorder}`,
              borderRadius: '12px',
              padding: '20px',
              backdropFilter: 'blur(10px)'
            }}
          >
            <h3 style={{ color: cardText, marginBottom: '12px', fontSize: '18px' }}>
              Card Title
            </h3>
            <p style={{ color: cardTextSecondary, fontSize: '14px', lineHeight: 1.6 }}>
              Another card to show grid layout.
            </p>
          </div>
        </div>

        {/* Buttons Preview */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <button 
            style={{
              background: btnPrimaryBg,
              color: btnPrimaryText,
              border: 'none',
              padding: '10px 20px',
              borderRadius: '6px',
              fontWeight: 500,
              cursor: 'pointer'
            }}
          >
            Primary Button
          </button>
          <button 
            style={{
              background: btnSecondaryBg,
              color: btnSecondaryText,
              border: `1px solid ${cardBorder}`,
              padding: '10px 20px',
              borderRadius: '6px',
              fontWeight: 500,
              cursor: 'pointer'
            }}
          >
            Secondary Button
          </button>
          <button 
            style={{
              background: 'transparent',
              color: btnOutlineText,
              border: `1px solid ${btnOutlineBorder}`,
              padding: '10px 20px',
              borderRadius: '6px',
              fontWeight: 500,
              cursor: 'pointer'
            }}
          >
            Outline Button
          </button>
        </div>

        {/* Text Styles Preview */}
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ color: textPrimary, fontFamily: headingFont, marginBottom: '12px' }}>
            Heading 1
          </h1>
          <h2 style={{ color: textPrimary, fontFamily: headingFont, marginBottom: '12px' }}>
            Heading 2
          </h2>
          <p style={{ color: textPrimary, fontFamily: bodyFont, marginBottom: '8px' }}>
            Primary text color with body font.
          </p>
          <p style={{ color: textSecondary, fontFamily: bodyFont, marginBottom: '8px' }}>
            Secondary text color for less important content.
          </p>
          <a href="#" style={{ color: accent, textDecoration: 'none', fontWeight: 500 }}>
            Link with accent color
          </a>
        </div>
      </div>

      {/* Footer Preview */}
      <div 
        className="preview-footer"
        style={{
          background: footerBg,
          borderTop: `1px solid ${footerBorder}`,
          padding: '24px',
          borderRadius: '0 0 8px 8px',
          backdropFilter: 'blur(10px)',
          marginTop: 'auto'
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: footerText, marginBottom: '8px', fontSize: '14px' }}>
            Footer text with secondary color
          </p>
          <a href="#" style={{ color: footerLinkText, textDecoration: 'none', fontWeight: 500 }}>
            Footer Link
          </a>
        </div>
      </div>
    </div>
  )
}

