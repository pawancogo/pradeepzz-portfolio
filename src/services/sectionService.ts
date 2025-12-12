/**
 * Service Layer - Home Page Section Building Logic
 * SOLID: Single Responsibility - Handles section building for home page
 * Clean Architecture: Service layer
 */

import { PortfolioData, NavigationMeta } from '../types';
import { normalizeSectionName, getRoutePath, getDisplayLabel, buildNavPath } from './routingService';
import { navigationService } from './navigationService';
import { iconService } from './iconService';
import { getFieldValue } from '../utils/dataTransformers';

export interface HomeSection {
  path: string;
  title: string;
  description: string;
  icon: string;
  gradient: string;
}

class SectionService {
  /**
   * Build sections for home page from portfolio data
   */
  buildSections(data: PortfolioData): HomeSection[] {
    const sectionsList: HomeSection[] = [];
    const addedPaths = new Set<string>();

    if (data.Meta && data.Meta.length > 0) {
      const activeSections = navigationService.getActiveSections(data.Meta);

      activeSections.forEach((section) => {
        const routePath = getRoutePath(section.sectionName);
        
        if (!addedPaths.has(routePath)) {
          const metaItem = data.Meta!.find((item: NavigationMeta) => {
            const itemSectionName = item.sheet_name || item['sheet_name'] || '';
            return normalizeSectionName(itemSectionName) === section.sectionName;
          });

          const displayName = section.displayName || getDisplayLabel(section.sectionName);
          const metaIcon = metaItem ? getFieldValue(metaItem, 'icon', '') : '';
          const icon = iconService.getIcon(metaIcon, section.sectionName);
          const description = metaItem 
            ? getFieldValue(metaItem, 'description', `${displayName} information`)
            : `${displayName} information`;
          const gradient = metaItem 
            ? getFieldValue(metaItem, 'gradient', 'from-gray-500 to-gray-600')
            : 'from-gray-500 to-gray-600';

          sectionsList.push({
            path: buildNavPath(routePath),
            title: displayName,
            description,
            icon,
            gradient,
          });
          addedPaths.add(routePath);
        }
      });

      // Add About section if not already added
      this.addAboutSectionIfNeeded(data, sectionsList, addedPaths);
    } else {
      // Fallback: create sections from data keys
      this.buildSectionsFromDataKeys(data, sectionsList, addedPaths);
    }

    return sectionsList;
  }

  /**
   * Add About section if not already present
   */
  private addAboutSectionIfNeeded(
    data: PortfolioData,
    sectionsList: HomeSection[],
    addedPaths: Set<string>
  ): void {
    const aboutAlreadyAdded = Array.from(addedPaths).some(path => {
      const pathLower = path.toLowerCase();
      return pathLower.includes('about') || pathLower === '/' || pathLower === '/about';
    });

    if (!aboutAlreadyAdded) {
      // Check if profile data exists (Rails API structure)
      const hasProfile = data.profile || (data.About && Array.isArray(data.About) && data.About.length > 0);
      
      if (hasProfile) {
        const aboutMetaItem = data.Meta!.find((item: NavigationMeta) => {
          const itemSectionName = item.sheet_name || item['sheet_name'] || '';
          const normalizedItem = normalizeSectionName(itemSectionName).toLowerCase();
          return normalizedItem.includes('about') || normalizedItem.includes('profile');
        });

        const normalized = 'about';
        const routePath = getRoutePath(normalized);
        
        if (!addedPaths.has(routePath)) {
          const aboutMetaIcon = aboutMetaItem ? getFieldValue(aboutMetaItem, 'icon', '') : '';
          const icon = iconService.getIcon(aboutMetaIcon, normalized);
          const description = aboutMetaItem 
            ? getFieldValue(aboutMetaItem, 'description', 'Learn more about me')
            : 'Learn more about me';
          const gradient = aboutMetaItem 
            ? getFieldValue(aboutMetaItem, 'gradient', 'from-blue-500 to-cyan-500')
            : 'from-blue-500 to-cyan-500';

          sectionsList.unshift({
            path: buildNavPath(routePath),
            title: getDisplayLabel(normalized),
            description,
            icon,
            gradient,
          });
          addedPaths.add(routePath);
        }
      }
    }
  }

  /**
   * Build sections from data keys (fallback when Meta is not available)
   */
  private buildSectionsFromDataKeys(
    data: PortfolioData,
    sectionsList: HomeSection[],
    addedPaths: Set<string>
  ): void {
    const dataKeys = Object.keys(data).filter(k => 
      k !== 'Meta' && k !== 'contacts' && k !== 'profile' && Array.isArray((data as any)[k])
    );

    dataKeys.forEach((sectionName) => {
      const normalized = normalizeSectionName(sectionName);
      const routePath = getRoutePath(normalized);
      
      if (!addedPaths.has(routePath)) {
        const lowerKey = normalized.toLowerCase();
        const icon = lowerKey.includes('about') || lowerKey.includes('profile') 
          ? '👤' 
          : lowerKey.includes('contact') 
            ? '📬' 
            : '📋';
        const description = lowerKey.includes('about') || lowerKey.includes('profile')
          ? 'Learn more about me'
          : `${getDisplayLabel(normalized)} information`;

        sectionsList.push({
          path: buildNavPath(routePath),
          title: getDisplayLabel(normalized),
          description,
          icon,
          gradient: 'from-gray-500 to-gray-600',
        });
        addedPaths.add(routePath);
      }
    });
  }
}

export const sectionService = new SectionService();
