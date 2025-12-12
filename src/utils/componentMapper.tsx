import { ComponentType } from 'react'
import About from '../page-components/About'
import Skills from '../page-components/Skills'
import Experience from '../page-components/Experience'
import Projects from '../page-components/Projects'
import Services from '../page-components/Services'
import Achievements from '../page-components/Achievements'
import Contacts from '../page-components/Contacts'
import Biodata from '../page-components/Biodata'
import { PortfolioData } from '../types';
import { normalizeSectionName } from '../services/routingService';
import { sectionDataService } from '../services/sectionDataService';
import { isAboutSection } from './sectionUtils';

/**
 * Get component for a section name dynamically
 */
export function getComponentForSection(sectionName: string): ComponentType<any> | null {
  const normalized = normalizeSectionName(sectionName).toLowerCase();
  
  // Map section names to components
  if (isAboutSection(sectionName)) {
    return About;
  }
  
  if (normalized.includes('skill')) {
    return Skills;
  }
  
  if (normalized.includes('experience') || normalized.includes('work')) {
    return Experience;
  }
  
  if (normalized.includes('project')) {
    return Projects;
  }
  
  if (normalized.includes('service')) {
    return Services;
  }
  
  if (normalized.includes('achievement') || normalized.includes('award')) {
    return Achievements;
  }
  
  if (normalized.includes('contact')) {
    return Contacts;
  }
  
  if (normalized.includes('biodata') || normalized.includes('bio-data') || normalized.includes('bio_data')) {
    return Biodata;
  }
  
  return null;
}

/**
 * Get props for a component based on section name and portfolio data
 */
export function getComponentProps(sectionName: string, portfolioData: PortfolioData): any {
  return sectionDataService.getComponentProps(sectionName, portfolioData);
}
