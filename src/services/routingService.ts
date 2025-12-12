import { formatForDisplay as formatTextForDisplay } from '../utils/textUtils';

export function getBasePath(): string {
  return '';
}

export function buildNavPath(routePath: string): string {
  return routePath.startsWith('/') ? routePath : `/${routePath}`;
}

/**
 * Normalize section name
 */
export function normalizeSectionName(sectionName: string): string {
  return sectionName.trim();
}

/**
 * Get route path from section name
 */
export function getRoutePath(sectionName: string): string {
  return `/${normalizeSectionName(sectionName).toLowerCase().replace(/_/g, '-')}`;
}

export function formatForDisplay(text: string): string {
  return formatTextForDisplay(text);
}

export function getDisplayLabel(sectionName: string, displayName?: string): string {
  if (displayName?.trim()) {
    return displayName.trim();
  }
  
  const normalized = normalizeSectionName(sectionName).toLowerCase();
  if (normalized.includes('about') || normalized.includes('profile') || normalized.includes('personal')) {
    return 'About';
  }
  
  return formatForDisplay(sectionName);
}
