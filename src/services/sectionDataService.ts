import { PortfolioData } from '../types';
import { isAboutSection } from '../utils/sectionUtils';

/**
 * Service Layer - Component Props Preparation
 * Works with Rails API structure directly
 */
class SectionDataService {
  /**
   * Get component props for a section
   * Rails API returns clean data structure
   */
  getComponentProps(sectionName: string, portfolioData: PortfolioData): any {
    const normalized = sectionName.toLowerCase();
    
    // Handle About/Profile section
    if (isAboutSection(sectionName)) {
      const profile = portfolioData.profile;
      const aboutArray = portfolioData.About || (profile ? [profile] : []);
      
      return {
        data: aboutArray,
        contacts: portfolioData.contacts || portfolioData.Contacts || [],
      };
    }
    
    // Handle Contacts
    if (normalized.includes('contact')) {
      const contacts = portfolioData.contacts || portfolioData.Contacts || [];
      return { data: contacts };
    }
    
    // Handle other sections - Rails API returns clean arrays
    let sectionData: any[] = [];
    
    if (normalized === 'skills' || normalized.includes('skill')) {
      sectionData = portfolioData.skills || portfolioData.Skills || [];
    } else if (normalized === 'experiences' || normalized === 'experience') {
      sectionData = portfolioData.experiences || portfolioData.Experience || [];
    } else if (normalized === 'projects' || normalized.includes('project')) {
      sectionData = portfolioData.projects || portfolioData.Projects || [];
    } else if (normalized === 'services' || normalized.includes('service')) {
      sectionData = portfolioData.services || portfolioData.Services || [];
    } else if (normalized === 'achievements' || normalized.includes('achievement')) {
      sectionData = portfolioData.achievements || portfolioData.Achievements || [];
    } else if (normalized === 'biodata' || normalized.includes('bio')) {
      sectionData = portfolioData.biodata || [];
    } else {
      // Fallback: try to find by key name
      const matchingKey = Object.keys(portfolioData).find(key => 
        key.toLowerCase() === normalized || 
        key.toLowerCase().includes(normalized) ||
        normalized.includes(key.toLowerCase())
      );
      
      if (matchingKey) {
        const data = (portfolioData as any)[matchingKey];
        sectionData = Array.isArray(data) ? data : [];
      }
    }
    
    return {
      data: sectionData,
    };
  }
}

export const sectionDataService = new SectionDataService();

