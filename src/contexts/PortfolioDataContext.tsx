'use client'

/**
 * Portfolio Data Context - Manages portfolio data from Rails API
 * Uses Next.js API routes as proxy to Rails backend
 * Loads data on-demand based on route navigation
 */

import { createContext, useContext, useState, useEffect, useCallback, useRef, ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { apiService } from '../services/apiService'
import { PortfolioData, PersonalInfo, ProfileData } from '../types'
import { buildThemePreference } from '../utils/themeSelector'
import { normalizeSectionName, getRoutePath } from '../services/routingService'

interface PortfolioDataContextType {
  portfolioData: PortfolioData | null
  headerData: Partial<PortfolioData> | null
  loading: boolean
  headerLoading: boolean
  error: string | null
  isUnauthorized: boolean
  loadedSections: Set<string>
  loadingSections: Set<string>
  sectionErrors: Map<string, string>
  themeSelector: string
  loadSection: (sectionName: string) => Promise<void>
}

const PortfolioDataContext = createContext<PortfolioDataContextType | undefined>(undefined)

export function PortfolioDataProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null)
  const [headerData, setHeaderData] = useState<Partial<PortfolioData> | null>(null)
  const [loading, setLoading] = useState(false)
  const [headerLoading, setHeaderLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isUnauthorized, setIsUnauthorized] = useState(false)
  const [loadedSections, setLoadedSections] = useState<Set<string>>(new Set(['meta', 'profile', 'contacts']))
  const [loadingSections, setLoadingSections] = useState<Set<string>>(new Set())
  const [sectionErrors, setSectionErrors] = useState<Map<string, string>>(new Map())
  const [isMounted, setIsMounted] = useState(false)
  const [themeSelector, setThemeSelector] = useState(() => buildThemePreference())
  
  const updateThemeSelector = useCallback((profileData?: ProfileData | null) => {
    // Convert profile data to PersonalInfo array format for theme selector
    const aboutArray = profileData ? [profileData as any] : []
    setThemeSelector(buildThemePreference(aboutArray as PersonalInfo[] | undefined))
  }, [])

  // Use refs to track state synchronously and avoid unnecessary re-renders
  const loadedSectionsRef = useRef<Set<string>>(new Set(['meta', 'profile', 'contacts']))
  const loadingSectionsRef = useRef<Set<string>>(new Set())
  const portfolioDataRef = useRef<PortfolioData | null>(null)
  const hasLoadedHeaderRef = useRef(false)
  const hasInitializedPortfolioDataRef = useRef(false)
  const isFetchingRef = useRef(false)
  const isFetchingHeaderRef = useRef(false)
  
  // Set mounted flag on client-side only
  useEffect(() => {
    setIsMounted(true)
  }, [])
  
  // Keep refs in sync with state
  useEffect(() => {
    loadedSectionsRef.current = loadedSections
  }, [loadedSections])
  
  useEffect(() => {
    loadingSectionsRef.current = loadingSections
  }, [loadingSections])
  
  useEffect(() => {
    portfolioDataRef.current = portfolioData
  }, [portfolioData])

  // Load a section lazily when needed via API
  const loadSection = useCallback(async (sectionName: string) => {
    const normalizedSectionName = sectionName.toLowerCase().trim()
    
    // Check if already loaded or loading
    if (loadedSectionsRef.current.has(normalizedSectionName) || 
        loadingSectionsRef.current.has(normalizedSectionName)) {
      return
    }
    
    // Check if data already exists in current portfolioData state
    const currentPortfolioData = portfolioDataRef.current
    if (currentPortfolioData && (currentPortfolioData as any)[normalizedSectionName] !== undefined) {
      setLoadedSections(prev => {
        const next = new Set(prev).add(normalizedSectionName)
        loadedSectionsRef.current = next
        return next
      })
      return
    }
    
    // Mark as loading
    loadingSectionsRef.current = new Set(loadingSectionsRef.current).add(normalizedSectionName)
    setLoadingSections(prev => new Set(prev).add(normalizedSectionName))
    
    try {
      let sectionData: any[] = []
      
      // Map section names to API endpoints
      if (normalizedSectionName === 'contacts') {
        const response = await apiService.fetchContactsData()
        sectionData = Array.isArray(response.contacts) ? response.contacts : []
      } else if (normalizedSectionName === 'skills') {
        const response = await apiService.fetchSkillsData()
        sectionData = Array.isArray(response.skills) ? response.skills : []
      } else if (normalizedSectionName === 'experience' || normalizedSectionName === 'experiences') {
        const response = await apiService.fetchExperiencesData()
        sectionData = Array.isArray(response.experiences) ? response.experiences : []
      } else if (normalizedSectionName === 'projects') {
        const response = await apiService.fetchProjectsData()
        sectionData = Array.isArray(response.projects) ? response.projects : []
      } else if (normalizedSectionName === 'services') {
        const response = await apiService.fetchServicesData()
        sectionData = Array.isArray(response.services) ? response.services : []
      } else if (normalizedSectionName === 'achievements') {
        const response = await apiService.fetchAchievementsData()
        sectionData = Array.isArray(response.achievements) ? response.achievements : []
      } else if (normalizedSectionName === 'biodata' || normalizedSectionName === 'bio_data') {
        const response = await apiService.fetchBiodataData()
        sectionData = Array.isArray(response.biodata) ? response.biodata : []
      }
      
      // Store data - Rails API uses lowercase keys
      setPortfolioData(prev => {
        const baseData = prev || { Meta: [], profile: undefined, contacts: [] } as PortfolioData
        return {
          ...baseData,
          [normalizedSectionName]: sectionData,
        }
      })
      
      // Mark as loaded
      setLoadedSections(prev => {
        const next = new Set(prev).add(normalizedSectionName)
        loadedSectionsRef.current = next
        return next
      })
      
      // Clear errors
      setSectionErrors(prev => {
        const next = new Map(prev)
        next.delete(normalizedSectionName)
        return next
      })
    } catch (err: any) {
      const errorMessage = err?.message || `Failed to load ${sectionName}`
      setSectionErrors(prev => {
        const next = new Map(prev)
        next.set(normalizedSectionName, errorMessage)
        return next
      })
      // Set empty array on error
      setPortfolioData(prev => {
        const baseData = prev || { Meta: [], profile: undefined, contacts: [] } as PortfolioData
        return {
          ...baseData,
          [normalizedSectionName]: [],
        }
      })
      setLoadedSections(prev => {
        const next = new Set(prev).add(normalizedSectionName)
        loadedSectionsRef.current = next
        return next
      })
    } finally {
      // Remove from loading
      setLoadingSections(prev => {
        const next = new Set(prev)
        next.delete(normalizedSectionName)
        loadingSectionsRef.current = next
        return next
      })
    }
  }, [])

  const isMountedRef = useRef(true)
  useEffect(() => {
    isMountedRef.current = true
    return () => {
      isMountedRef.current = false
    }
  }, [])

  // Load header data first (Meta, Profile, Contacts) - needed for navbar on all pages
  useEffect(() => {
    if (hasLoadedHeaderRef.current || isFetchingHeaderRef.current) {
      if (hasLoadedHeaderRef.current && headerLoading) {
        setHeaderLoading(false)
      }
      return
    }
    
    isMountedRef.current = true
    
    const loadHeader = async () => {
      if (hasLoadedHeaderRef.current || isFetchingHeaderRef.current) {
        return
      }
      
      isFetchingHeaderRef.current = true
      
      try {
        setHeaderLoading(true)
        setError(null)
        
        // Use optimized endpoints: navigation + profile
        const [navigationData, profileData] = await Promise.all([
          apiService.fetchNavigationData(),
          apiService.fetchProfileData()
        ])
        
        // Rails API returns: {profile: {name, email, phone, etc}, contacts: [...]}
        // NOTE: auth_token is NOT included in response for security reasons
        const profile = profileData.profile || {}
        const contacts = Array.isArray(profileData.contacts) ? profileData.contacts : []
        
        // Combine into header data format
        const data = {
          Meta: navigationData.Meta || [],
          profile: profile,
          About: [profile], // For components that expect About array
          contacts: contacts,
        } as Partial<PortfolioData>
        
        if (!data || !data.Meta) {
          throw new Error('Received null or undefined header data from API')
        }
        
        if (isMountedRef.current && !hasLoadedHeaderRef.current) {
          setHeaderData(data)
          updateThemeSelector(profile as ProfileData)
          // Merge header data into portfolioData if it exists
          if (portfolioData) {
            setPortfolioData({ ...portfolioData, ...data })
          }
          setIsUnauthorized(false)
          hasLoadedHeaderRef.current = true
        }
        setHeaderLoading(false)
      } catch (err: any) {
        if (isMountedRef.current) {
          if (err?.status === 401 || err?.message?.includes('Unauthorized')) {
            setIsUnauthorized(true)
            setError('Unauthorized access. Please verify your authentication credentials.')
          } else {
            setIsUnauthorized(false)
            const errorMessage = err?.message || 'Failed to load header data. Please check if NEXT_PUBLIC_API_URL and NEXT_PUBLIC_PORTFOLIO_SLUG are configured correctly.'
            setError(errorMessage)
          }
          hasLoadedHeaderRef.current = false
        }
        setHeaderLoading(false)
      } finally {
        isFetchingHeaderRef.current = false
      }
    }

    loadHeader()
  }, []) // Only run once on mount

  // Initialize portfolioData with header data
  useEffect(() => {
    if (headerData && !hasInitializedPortfolioDataRef.current) {
      const currentPortfolioData = portfolioDataRef.current
      if (!currentPortfolioData) {
        const aboutArray = headerData.About && typeof headerData.About === 'object' && !Array.isArray(headerData.About)
          ? [headerData.About]
          : (Array.isArray(headerData.About) ? headerData.About : [])
        
        const initialData = {
          Meta: headerData.Meta || [],
          profile: headerData.profile,
          About: aboutArray,
          contacts: headerData.contacts || [],
        } as PortfolioData
        
        setPortfolioData(initialData)
        updateThemeSelector(headerData.profile as ProfileData)
      }
      hasInitializedPortfolioDataRef.current = true
    }
  }, [headerData, updateThemeSelector])

  // Load data on-demand based on current route
  useEffect(() => {
    if (!portfolioData || !pathname || !portfolioData.Meta) {
      return
    }
    
    const normalizedPath = pathname.toLowerCase().replace(/^\//, '').trim()
    
    // Home page: no additional API call needed
    if (normalizedPath === '' || normalizedPath === '/') {
      return
    }
    
    // Find matching section from Meta data
    const matchingMeta = portfolioData.Meta.find((item: any) => {
      const sectionName = item.sheet_name || item['sheet_name'] || ''
      const normalized = normalizeSectionName(sectionName)
      const routePath = getRoutePath(normalized).replace(/^\//, '').toLowerCase()
      return routePath === normalizedPath
    })
    
    if (!matchingMeta) {
      return
    }
    
    const sectionName = (matchingMeta.sheet_name || matchingMeta['sheet_name'] || '').toLowerCase().trim()
    
    // About uses profile data (already loaded)
    if (sectionName === 'about') {
      return
    }
    
    // Check if already loaded
    const normalizedSectionName = sectionName.toLowerCase().trim()
    
    const isAlreadyLoaded = loadedSectionsRef.current.has(normalizedSectionName) ||
                            (portfolioData as any)[normalizedSectionName] !== undefined
    
    if (isAlreadyLoaded || loadingSectionsRef.current.has(normalizedSectionName)) {
      return
    }
    
    // Trigger API call for this section
    loadSection(sectionName)
  }, [pathname, portfolioData, loadSection])

  return (
    <PortfolioDataContext.Provider
      value={{
        portfolioData: portfolioData || (headerData as PortfolioData) || null,
        headerData,
        loading,
        headerLoading,
        error,
        isUnauthorized,
        loadedSections,
        loadingSections,
        sectionErrors,
        themeSelector,
        loadSection,
      }}
    >
      {children}
    </PortfolioDataContext.Provider>
  )
}

export function usePortfolioData() {
  const context = useContext(PortfolioDataContext)
  if (context === undefined) {
    throw new Error('usePortfolioData must be used within a PortfolioDataProvider')
  }
  return context
}
