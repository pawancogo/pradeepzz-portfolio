import { PortfolioData, ProfileData } from '../types';
import { normalizeSectionName } from '../services/routingService';

/**
 * Extract profile data from portfolio data
 * Rails API returns profile object directly
 */
export function extractPersonalInfo(portfolioData: PortfolioData): ProfileData | any {
  // Rails API structure: profile object
  if (portfolioData.profile) {
    return portfolioData.profile;
  }
  
  // Legacy support: About array
  if (portfolioData.About && Array.isArray(portfolioData.About) && portfolioData.About.length > 0) {
    return portfolioData.About[0];
  }
  
  // Fallback: try to find About key
  const aboutKey = Object.keys(portfolioData).find(k => 
    k.toLowerCase().includes('about') || 
    k.toLowerCase().includes('profile') || 
    k.toLowerCase().includes('personal')
  );
  
  if (aboutKey) {
    const aboutData = (portfolioData as any)[aboutKey];
    if (Array.isArray(aboutData) && aboutData.length > 0) {
      return aboutData[0];
    }
    return aboutData || {};
  }
  
  return {};
}

/**
 * Check if a section name represents an About/Profile section
 */
export function isAboutSection(sectionName: string): boolean {
  const normalized = normalizeSectionName(sectionName).toLowerCase();
  return normalized.includes('about') || 
         normalized.includes('profile') || 
         normalized.includes('personal') ||
         normalized.includes('info');
}

