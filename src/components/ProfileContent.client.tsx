'use client'

import { useState, useEffect } from 'react'
import { usePortfolioData } from '@/src/contexts/PortfolioDataContext'
import { usePathname } from 'next/navigation'
import { LoadingSpinner, ErrorDisplay } from '@/src/utils/uiHelpers'
import AnimatedBackground from './AnimatedBackground'
import AppRoutes from './AppRoutes.client'
import { selectTheme } from '@/src/data/themeConfig'
import { themeToCssVariables } from '@/src/utils/themeCssVars'
import { mergeThemeWithDefaults } from '@/src/utils/themeMerger'
import { apiService } from '@/src/services/apiService'

export default function ProfileContent() {
  const pathname = usePathname()
  const [isMounted, setIsMounted] = useState(false)
  const [apiTheme, setApiTheme] = useState<any>(null)
  const {
    portfolioData,
    headerData,
    headerLoading,
    loading,
    error,
    isUnauthorized,
    loadedSections,
    loadingSections,
    sectionErrors,
    loadSection,
    themeSelector,
  } = usePortfolioData()

  // Set mounted flag on client-side only (prevents hydration mismatch)
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Fetch theme from API
  useEffect(() => {
    const fetchTheme = async () => {
      try {
        const themeData = await apiService.fetchThemeData()
        setApiTheme(themeData.config)
      } catch (err) {
        console.warn('Failed to fetch theme from API, using fallback:', err)
        setApiTheme(null) // Will use default theme
      }
    }
    fetchTheme()
  }, [])

  // Check if we're on a page that doesn't need portfolio data (client-side only)
  // During SSR, always assume we need data to prevent hydration mismatch
  const isWebsiteInquiryPage = isMounted && (pathname?.includes('/website-inquiry') || pathname === '/website-inquiry')

  // Apply theme - prioritize API theme, fallback to themeSelector, then default
  useEffect(() => {
    const root = document.documentElement
    let theme
    
    if (apiTheme) {
      // Use API theme merged with defaults
      theme = mergeThemeWithDefaults(apiTheme)
    } else {
      // Fallback to themeSelector (from profile data or env)
      theme = selectTheme(themeSelector)
    }
    
    const cssVars = themeToCssVariables(theme)
    Object.entries(cssVars).forEach(([key, value]) => {
      root.style.setProperty(key, value)
    })
  }, [apiTheme, themeSelector])

  // Always render AppRoutes (which includes Navbar) since headerData is available
  // Show loading/error only in the content area below the header
  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      <AppRoutes 
        portfolioData={portfolioData} 
        loadSection={loadSection} 
        loadedSections={loadedSections} 
        loadingSections={loadingSections}
        sectionErrors={sectionErrors}
        isLoading={loading && !isWebsiteInquiryPage}
        error={error && !isWebsiteInquiryPage ? error : null}
        isUnauthorized={isUnauthorized && !isWebsiteInquiryPage}
      />
    </div>
  )
}

