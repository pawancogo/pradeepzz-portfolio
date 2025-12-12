import { baseRouteDefinitions } from '@portfolio/config'
import { PortfolioData, NavigationMeta, RouteConfig } from '../types'
import { normalizeSectionName, getRoutePath } from './routingService'
import { getComponentForSection } from '../utils/componentMapper'
import { getModuleComponent } from '@/src/config/moduleRegistry'

class RouteService {
  generateRoutes(portfolioData: PortfolioData): RouteConfig[] {
    const routeList: RouteConfig[] = [];
    
    // Register static routes defined via base configuration
    const staticRoutes = baseRouteDefinitions
      .map((definition) => {
        const Component = getModuleComponent(definition.moduleId)
        if (!Component) {
          return null
        }
        
        return {
          path: definition.path,
          sectionName: definition.sectionName || definition.path,
          Component,
        }
      })
      .filter(Boolean) as RouteConfig[]
    
    routeList.push(...staticRoutes)
    
    // Generate routes from navigation meta (Rails API structure)
    if (portfolioData.Meta && portfolioData.Meta.length > 0) {
      const activeSections = this.getActiveSections(portfolioData.Meta);
      
      activeSections.forEach((item: NavigationMeta) => {
        const sectionName = item.sheet_name || item['sheet_name'] || '';
        const normalized = normalizeSectionName(sectionName).toLowerCase();
        const Component = getComponentForSection(normalized);
        
        if (Component) {
          const routePath = getRoutePath(normalized);
          const relativePath = routePath.startsWith('/') ? routePath.slice(1) : routePath;
          
          routeList.push({
            path: relativePath,
            sectionName: normalized,
            Component: Component,
          });
        }
      });
    } else {
      // Fallback: create routes for all sections found in portfolioData
      const dataKeys = Object.keys(portfolioData).filter(k => 
        k !== 'Meta' && 
        k !== 'contacts' && 
        k !== 'profile' &&
        Array.isArray((portfolioData as any)[k])
      );
      
      dataKeys.forEach((sectionName) => {
        const normalized = sectionName.toLowerCase();
        const Component = getComponentForSection(normalized);
        if (Component) {
          const routePath = getRoutePath(normalized);
          const relativePath = routePath.startsWith('/') ? routePath.slice(1) : routePath;
          
          routeList.push({
            path: relativePath,
            sectionName: normalized,
            Component: Component,
          });
        }
      });
    }
    
    return routeList
  }

  private getActiveSections(metaData: NavigationMeta[]): NavigationMeta[] {
    return metaData.filter((item: NavigationMeta) => {
      const active = item.active || item.Active || item.ACTIVE || ''
      return active.toString().toUpperCase() === 'TRUE' || active.toString() === '1'
    })
  }
}

export const routeService = new RouteService()
