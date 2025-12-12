import type { ComponentType } from 'react'

/**
 * Core domain models shared across applications.
 * These are UI-framework agnostic data contracts.
 */

export interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
  budget: string
  portal?: string
}

export interface SubscriptionStatus {
  isExpired: boolean
  daysRemaining: number | null
  isExpiringSoon: boolean
  expiryDate: string | null
}

export interface ContactConfig {
  adminEmail: string | undefined
  apiUrl: string | undefined
  hasContactMethod: boolean
}

export interface EmailInfo {
  email: string
  subject: string
}

export interface PersonalInfo {
  [key: string]: string
}

export interface Skill {
  [key: string]: string
}

export interface Experience {
  [key: string]: string
}

export interface Project {
  [key: string]: string
}

export interface Achievement {
  [key: string]: string
}

export interface Contact {
  [key: string]: string
}

export interface Service {
  [key: string]: string
}

// Rails API Response Types
export interface NavigationMeta {
  sheet_name: string
  display_name?: string
  icon?: string
  description?: string
  active?: string
  order?: string
  [key: string]: string | undefined
}

export interface ProfileData {
  name?: string
  email?: string
  phone?: string
  title?: string
  summary?: string
  profile_pic?: string
  current_location?: string
  permanent_location?: string
  experience?: string
  greeting?: string
  auth_token?: string
  [key: string]: string | undefined
}

// PortfolioData matches Rails API response structure
export interface PortfolioData {
  // Navigation data (from /api/navigation)
  Meta?: NavigationMeta[]
  
  // Profile data (from /api/profile)
  profile?: ProfileData
  About?: PersonalInfo[] // Legacy support - profile data converted to array
  
  // Section data (from individual endpoints)
  skills?: Skill[]
  experiences?: Experience[]
  projects?: Project[]
  achievements?: Achievement[]
  contacts?: Contact[]
  services?: Service[]
  biodata?: any[]
  
  // Legacy fields for backward compatibility
  Skills?: Skill[]
  Experience?: Experience[]
  Projects?: Project[]
  Achievements?: Achievement[]
  Contacts?: Contact[]
  Services?: Service[]
  Profile?: any[]
  ActiveProfile?: any
  [key: string]: any
}

export interface RouteConfig {
  path: string
  sectionName: string
  Component: ComponentType<any>
}

export interface NavItem {
  path: string
  label: string
  sectionName?: string // Changed from sheetName
}

export interface ActiveSection {
  sectionName: string // Changed from sheetName
  displayName?: string
  order: number
  active: boolean
}


