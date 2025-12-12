import { NavigationMeta } from '../types'
import { normalizeSectionName, getRoutePath, getDisplayLabel, buildNavPath } from './routingService'
import { ActiveSection, NavItem } from '../domain/models'

class NavigationService {
  getActiveSections(metaData: NavigationMeta[]): ActiveSection[] {
    return metaData
      .filter((item) => {
        const active = item.active || item.Active || item.ACTIVE || ''
        return active.toString().toUpperCase() === 'TRUE' || active.toString() === '1'
      })
      .map((item) => {
        const sectionName = item.sheet_name || item['sheet_name'] || ''
        const normalized = normalizeSectionName(sectionName)
        const displayName = item.display_name || 
                           item['display_name'] || 
                           item.Display_Name || 
                           item['Display_Name'] ||
                           item.DisplayName ||
                           item['DisplayName'] || ''
        
        const order = parseInt(item.order || item.Order || item.ORDER || '999') || 999
        
        return {
          sectionName: normalized,
          displayName: displayName.trim(),
          order,
          active: true,
        }
      })
      .sort((a, b) => a.order - b.order)
  }

  buildNavItems(activeSections: ActiveSection[], basePath: string): NavItem[] {
    const items: NavItem[] = [{ path: basePath || '/', label: 'Home' }]
    
    activeSections.forEach((section) => {
      const routePath = getRoutePath(section.sectionName)
      const fullPath = buildNavPath(routePath)
      const label = section.displayName || getDisplayLabel(section.sectionName)
      
      items.push({
        path: fullPath,
        label,
        sectionName: section.sectionName,
      })
    })
    
    return items
  }

  limitNavItems(items: NavItem[], limit: number = 7): NavItem[] {
    return items.slice(0, limit)
  }
}

export const navigationService = new NavigationService()
