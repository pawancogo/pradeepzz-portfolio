'use client'

import { useEffect, useMemo, useState, memo, useCallback } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PortfolioData, NavigationMeta } from '@/src/types'
import { routeService } from '@/src/services/routeService'
import { componentPropsService } from '@/src/services/componentPropsService'
import { usePersonalInfo } from '@/src/hooks/usePersonalInfo'
import { useSubscriptionRedirect } from '@/src/hooks/useSubscriptionRedirect'
import { subscriptionService } from '@/src/services/subscriptionService'
import { usePortfolioData } from '@/src/contexts/PortfolioDataContext'
import { getRouteFromPathname, isPathnameValid } from '@/src/utils/routeHelper'
import { getRoutePath, normalizeSectionName, getDisplayLabel } from '@/src/services/routingService'
import { SubscriptionStatus } from '@/src/domain/models'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'
import Home from '@/src/page-components/Home'
import WebsiteInquiry from '@/src/page-components/WebsiteInquiry'
import { LoadingSpinner as EnhancedLoadingSpinner } from './ui/LoadingSpinner'
import { ErrorDisplay } from '@/src/utils/uiHelpers'
import { UnauthorizedAccess } from './ui/UnauthorizedAccess'

// OPTIMIZED: Layout component defined outside to prevent recreation on every render
// This ensures Navbar, Footer, and ScrollToTop only re-render when their props change
interface LayoutProps {
  children: React.ReactNode
  navbarProps: {
    personalInfo?: any
    contacts?: any[]
    metaData?: NavigationMeta[]
  }
}

const Layout = memo(({ children, navbarProps }: LayoutProps) => (
  <div className="flex flex-col min-h-screen">
    <Navbar {...navbarProps} />
    <main className="flex-1 pt-20">
      {children}
    </main>
    <Footer />
    <ScrollToTop />
  </div>
))
Layout.displayName = 'Layout'

interface AppRoutesProps {
  portfolioData: PortfolioData | null
  loadSection: (sectionName: string) => Promise<void>
  loadedSections: Set<string>
  loadingSections: Set<string>
  sectionErrors: Map<string, string>
  isLoading?: boolean
  error?: string | null
  isUnauthorized?: boolean
}


export default function AppRoutes({
  portfolioData,
  loadSection,
  loadedSections,
  loadingSections,
  sectionErrors,
  isLoading = false,
  error = null,
  isUnauthorized = false
}: AppRoutesProps) {
  const pathname = usePathname()
  const [isMounted, setIsMounted] = useState(false)
  const [subscriptionStatus, setSubscriptionStatus] = useState<SubscriptionStatus>({
    isExpired: false,
    daysRemaining: null,
    isExpiringSoon: false,
    expiryDate: null,
  })
  const { headerData, headerLoading } = usePortfolioData()
  
  // Set mounted flag and subscription status on client-side only to prevent hydration mismatch
  useEffect(() => {
    setIsMounted(true)
    const fetchSubscriptionStatus = async () => {
      const apiStatus = await subscriptionService.getStatusFromAPI()
      if (apiStatus) {
        setSubscriptionStatus(apiStatus)
      } else {
        // Fallback to env var if API fails
        setSubscriptionStatus(subscriptionService.getStatus())
      }
    }
    fetchSubscriptionStatus()
  }, [])
  
  // Generate routes dynamically from meta sheet
  // Handle null portfolioData for pages that don't need it (like website-inquiry)
  const routes = useMemo(() => {
    if (!portfolioData) {
      // Return minimal routes for pages that don't need portfolio data
      return [
        {
          path: 'website-inquiry',
          sectionName: 'website-inquiry',
          Component: WebsiteInquiry,
        },
      ]
    }
    return routeService.generateRoutes(portfolioData)
  }, [portfolioData])
  
  // OPTIMIZED: Memoize data for personalInfo to prevent recalculation
  const dataForPersonalInfo = useMemo(
    () => portfolioData || (headerData as PortfolioData) || ({} as PortfolioData),
    [portfolioData, headerData]
  )
  const personalInfoData = usePersonalInfo(dataForPersonalInfo)
  
  // Handle subscription redirect
  useSubscriptionRedirect()
  
  // NOTE: Authentication is handled at API level, not blocking UI
  // APIs will return 401 if unauthorized, and we'll handle it in error states
  // This prevents blocking the UI with "Verifying access..." message
  
  // NOTE: Removed lazy loading logic - all sheets are now loaded upfront
  // The entire workbook is fetched in a single API call when master data loads
  // This eliminates per-route API calls and improves performance
  
  // OPTIMIZED: Memoize inquiry page check
  const isInquiryPage = useMemo(() => pathname?.includes('/website-inquiry'), [pathname])
  
  // OPTIMIZED: Memoize current path calculation
  const currentPath = useMemo(() => getRouteFromPathname(pathname), [pathname])
  
  // OPTIMIZED: Memoize route validation
  const isValid = useMemo(() => isPathnameValid(pathname, portfolioData), [pathname, portfolioData])
  const isDataPending = useMemo(() => !portfolioData && (isLoading || headerLoading), [portfolioData, isLoading, headerLoading])
  const shouldShowLoadingState = useMemo(
    () => isDataPending || (!portfolioData && !error && currentPath !== 'website-inquiry'),
    [isDataPending, portfolioData, error, currentPath]
  )
  
  // OPTIMIZED: Memoize navbar data to prevent recalculation on every render
  const navbarContacts = useMemo(
    () => portfolioData?.contacts ?? portfolioData?.Contacts ?? headerData?.contacts ?? headerData?.Contacts ?? [],
    [portfolioData?.contacts, portfolioData?.Contacts, headerData?.contacts, headerData?.Contacts]
  )
  const navbarMeta = useMemo(
    () => portfolioData?.Meta ?? headerData?.Meta ?? [],
    [portfolioData?.Meta, headerData?.Meta]
  )
  const metaSections: NavigationMeta[] = useMemo(
    () => (portfolioData?.Meta as NavigationMeta[]) || (headerData?.Meta as NavigationMeta[]) || [],
    [portfolioData?.Meta, headerData?.Meta]
  )
  
  // OPTIMIZED: Memoize helper functions
  const findMetaSectionByPath = useCallback((path: string) => {
    if (!path) return null
    return metaSections.find((section) => {
      const sectionName = section.sheet_name || section['sheet_name'] || ''
      const normalized = normalizeSectionName(sectionName || '').toLowerCase()
      const routePath = getRoutePath(normalized).replace(/^\//, '')
      return routePath === path.toLowerCase()
    })
  }, [metaSections])

  const isMetaSectionActive = useCallback((section: NavigationMeta | null) => {
    if (!section) return false
    const activeValue = section.active || section.Active || section.ACTIVE || ''
    return activeValue.toString().toUpperCase() === 'TRUE' || activeValue.toString() === '1'
  }, [])
  
  // OPTIMIZED: Memoize navbar props to prevent unnecessary Navbar re-renders
  const navbarProps = useMemo(
    () => ({
      personalInfo: personalInfoData.personalInfo,
      contacts: navbarContacts,
      metaData: navbarMeta,
    }),
    [personalInfoData.personalInfo, navbarContacts, navbarMeta]
  )

  // Check for inactive sections BEFORE trying to render components
  // This ensures disabled sections show proper error message
  const inactiveSectionCheck = useMemo(() => {
    if (!currentPath || currentPath === '' || currentPath === 'website-inquiry') {
      return null
    }
    
    // Check if this path matches a section in Meta data (even if inactive)
    const matchedSection = findMetaSectionByPath(currentPath)
    if (matchedSection && !isMetaSectionActive(matchedSection)) {
      const sectionName =
        matchedSection?.display_name ||
        matchedSection?.sheet_name ||
        currentPath
      const sectionLabel = getDisplayLabel(sectionName || currentPath)
      
      return {
        isInactive: true,
        sectionName,
        sectionLabel,
        displayName: matchedSection?.display_name || sectionName
      }
    }
    
    return null
  }, [currentPath, metaSections, findMetaSectionByPath, isMetaSectionActive])

  // OPTIMIZED: Memoize current component to prevent unnecessary re-renders
  // Only recalculate when route or data actually changes
  const currentComponent = useMemo(() => {
    // Check for inactive sections first
    if (inactiveSectionCheck?.isInactive) {
      return null // Will be handled by the inactive section check below
    }
    
    // Check for exact matches first
    if (currentPath === '') {
      // Home page needs portfolioData
      if (!portfolioData) {
        return (
          <div className="min-h-[60vh] flex items-center justify-center">
            <EnhancedLoadingSpinner message="Loading..." variant="dots" />
          </div>
        )
      } else {
        return <Home data={portfolioData} />
      }
    } else if (currentPath === 'website-inquiry') {
      // Website inquiry uses usePortfolioData hook directly, no props needed
      return <WebsiteInquiry />
    } else {
      // Find matching route from generated routes (case-insensitive)
      const matchingRoute = routes.find(r => {
        const routePath = r.path.startsWith('/') ? r.path.slice(1).toLowerCase() : r.path.toLowerCase()
        return routePath === currentPath
      })
      
      if (matchingRoute && matchingRoute.path !== 'website-inquiry') {
        const normalizedSectionName = matchingRoute.sectionName.toLowerCase()
        
        if (!portfolioData) {
          return (
            <div className="min-h-[60vh] flex items-center justify-center">
              <EnhancedLoadingSpinner message="Loading portfolio data..." variant="dots" />
            </div>
          )
        } else if (loadingSections.has(normalizedSectionName)) {
          return (
            <div className="min-h-[60vh] flex items-center justify-center">
              <EnhancedLoadingSpinner message={`Loading ${matchingRoute.sectionName}...`} variant="dots" />
            </div>
          )
        } else if (!matchingRoute.Component) {
          return (
            <div className="min-h-screen flex items-center justify-center">
              <ErrorDisplay error={`Component not found for section: ${matchingRoute.sectionName}`} />
            </div>
          )
        } else {
          const props = componentPropsService.prepareProps(normalizedSectionName, portfolioData, sectionErrors)
          const Component = matchingRoute.Component
          return <Component {...props} />
        }
      }
    }
    return null
  }, [currentPath, portfolioData, routes, loadingSections, sectionErrors, inactiveSectionCheck])

  // If expired and not on inquiry page, return null to prevent rendering (redirect will happen)
  // Only check after mount to prevent hydration mismatch
  // NOTE: This must come AFTER all hooks to comply with Rules of Hooks
  if (isMounted && subscriptionStatus.isExpired && !isInquiryPage) {
    return null
  }

  // Show inactive section message FIRST (before other checks)
  if (inactiveSectionCheck?.isInactive) {
    return (
      <Layout navbarProps={navbarProps}>
        <div className="min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center px-4 text-center">
          <div className="glass rounded-2xl border border-white/20 p-8 max-w-xl">
            <div className="text-5xl mb-4">🚧</div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              {inactiveSectionCheck.sectionLabel} Section Unavailable
            </h1>
            <p className="text-white/80 mb-6">
              This section is currently disabled. Please enable it in your portfolio settings to access this page.
            </p>
            <Link
              href="/"
              prefetch={false}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-105"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </Layout>
    )
  }

  // If route is invalid, show 404
  if (currentPath && !isValid) {
    if (isDataPending) {
      return (
        <Layout navbarProps={navbarProps}>
          <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center">
            <EnhancedLoadingSpinner message="Loading portfolio data..." variant="dots" />
          </div>
        </Layout>
      )
    }

    return (
      <Layout navbarProps={navbarProps}>
        <div className="min-h-screen flex items-center justify-center">
          <ErrorDisplay error="Page not found" />
        </div>
      </Layout>
    )
  }

  // Show error in content area if there's an error
  // Use UnauthorizedAccess component for 401 errors, otherwise use generic ErrorDisplay
  if (error) {
    if (isUnauthorized) {
      return (
        <Layout navbarProps={navbarProps}>
          <UnauthorizedAccess pathname={pathname} />
        </Layout>
      )
    }
    return (
      <Layout navbarProps={navbarProps}>
        <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center">
          <ErrorDisplay error={error} />
        </div>
      </Layout>
    )
  }

  // Show loading in content area only (header is already rendered)
  // Also show loading if portfolioData is null and we're not on website-inquiry page
  if (shouldShowLoadingState) {
    return (
      <Layout navbarProps={navbarProps}>
        <div className="min-h-[60vh] flex items-center justify-center">
          <EnhancedLoadingSpinner message="Loading portfolio data..." variant="dots" fullScreen={false} />
        </div>
      </Layout>
    )
  }

  return (
    <Layout navbarProps={navbarProps}>
      {currentComponent || (
        <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center">
          <ErrorDisplay error="Page not found" />
        </div>
      )}
    </Layout>
  )
}

