/**
 * API Service - Calls Rails backend API via Next.js API routes
 * Uses individual endpoints: /api/navigation, /api/profile, /api/skills, /api/experiences, etc.
 */

import { PortfolioData } from '../types'

class ApiService {
  private async request<T>(url: string, init?: RequestInit): Promise<T> {
    const { method = 'GET', ...rest } = init || {}
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    }

    const response = await fetch(url, {
      cache: 'no-store',
      headers,
      method,
      ...rest,
    })

    let payload: any = null
    try {
      payload = await response.json()
    } catch (error) {
      // Ignore JSON parsing errors for empty responses
    }

    if (!response.ok) {
      // Preserve status code for 401 handling
      const error: any = new Error(
        (payload && (payload.error || payload.message)) ||
        `Request to ${url} failed with status ${response.status}`
      )
      error.status = response.status
      error.payload = payload
      throw error
    }

    // Next.js API routes return data directly (they handle Rails backend proxying)
    return payload as T
  }

  /**
   * Fetch navigation data (Meta only) - optimized for route generation
   * Returns: { Meta: [...] }
   */
  async fetchNavigationData(): Promise<{ Meta: any[] }> {
    return this.request<{ Meta: any[] }>('/api/navigation')
  }

  /**
   * Fetch profile data - optimized for navbar
   * Returns: { profile: {name, email, phone, title, summary, etc}, contacts: [...] }
   */
  async fetchProfileData(): Promise<{ profile: any; contacts?: any[] }> {
    return this.request<{ profile: any; contacts?: any[] }>('/api/profile')
  }

  /**
   * Fetch contacts data - triggered when contacts page is accessed
   * Returns: { contacts: [...] }
   */
  async fetchContactsData(): Promise<{ contacts: any[] }> {
    return this.request<{ contacts: any[] }>('/api/contacts')
  }



  /**
   * Fetch skills data
   * Returns: { skills: [...] }
   */
  async fetchSkillsData(): Promise<{ skills: any[] }> {
    return this.request<{ skills: any[] }>('/api/skills')
  }

  /**
   * Fetch experiences data
   * Returns: { experiences: [...] }
   */
  async fetchExperiencesData(): Promise<{ experiences: any[] }> {
    return this.request<{ experiences: any[] }>('/api/experiences')
  }

  /**
   * Fetch projects data
   * Returns: { projects: [...] }
   */
  async fetchProjectsData(): Promise<{ projects: any[] }> {
    return this.request<{ projects: any[] }>('/api/projects')
  }

  /**
   * Fetch services data
   * Returns: { services: [...] }
   */
  async fetchServicesData(): Promise<{ services: any[] }> {
    return this.request<{ services: any[] }>('/api/services')
  }

  /**
   * Fetch achievements data
   * Returns: { achievements: [...] }
   */
  async fetchAchievementsData(): Promise<{ achievements: any[] }> {
    return this.request<{ achievements: any[] }>('/api/achievements')
  }

  /**
   * Fetch biodata data
   * Returns: { biodata: [...] }
   */
  async fetchBiodataData(): Promise<{ biodata: any[] }> {
    return this.request<{ biodata: any[] }>('/api/biodata')
  }

  /**
   * Fetch theme configuration
   * Returns: { theme: string, theme_id: number, name: string, config: ThemeDefinition }
   */
  async fetchThemeData(): Promise<{ theme: string; theme_id: number | null; name: string; config: any }> {
    return this.request<{ theme: string; theme_id: number | null; name: string; config: any }>('/api/theme')
  }

}

export const apiService = new ApiService()
